import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getApproximateLocation } from "@/lib/analytics/approximateLocation";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, name, otp, refCode } = body;

    if (!email || !password || !otp) {
      return NextResponse.json(
        { error: "Email, password, and OTP are required" },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const identifier = `reg_otp_${cleanEmail}`;

    // Verify OTP in VerificationToken table
    const record = await prisma.verificationToken.findFirst({
      where: {
        identifier,
        token: otp.trim(),
      },
    });

    if (!record) {
      return NextResponse.json(
        { error: "Invalid OTP code. Please check your email and try again." },
        { status: 400 }
      );
    }

    if (new Date() > record.expires) {
      // Delete expired token
      await prisma.verificationToken.deleteMany({ where: { identifier } });
      return NextResponse.json(
        { error: "OTP has expired. Please request a new code." },
        { status: 400 }
      );
    }

    // Check if user exists (edge case concurrent creation)
    const existingUser = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    // Look up referrer if refCode is provided
    let referredById: string | undefined = undefined;
    if (refCode && typeof refCode === "string") {
      const referrer = await prisma.user.findUnique({
        where: { referralCode: refCode.trim() },
        select: { id: true },
      });
      if (referrer) {
        referredById = referrer.id;
      }
    }

    // Detect acquisition platform from cookies, headers, or referrer
    const userAgent = req.headers.get("user-agent") || "";
    const referer = req.headers.get("referer") || req.headers.get("referrer") || "";
    const cookieHeader = req.headers.get("cookie") || "";
    const cookieMatch = cookieHeader.match(new RegExp("(?:^|; )ourstory_platform=([^;]*)"));
    const cookiePlatform = cookieMatch ? decodeURIComponent(cookieMatch[1]) : undefined;

    let detectedPlatform = body.platform || cookiePlatform;

    if (!detectedPlatform || typeof detectedPlatform !== "string") {
      if (referer.includes("whatsapp") || referer.includes("wa.me")) detectedPlatform = "WhatsApp 💬";
      else if (referer.includes("instagram")) detectedPlatform = "Instagram 📸";
      else if (referer.includes("facebook") || referer.includes("fb.com")) detectedPlatform = "Facebook 👥";
      else if (referer.includes("t.co") || referer.includes("twitter") || referer.includes("x.com")) detectedPlatform = "Twitter 🐦";
      else if (/mobile|iphone|ipad|android/i.test(userAgent)) {
        if (userAgent.includes("Android")) detectedPlatform = "Android Web 📱";
        else if (userAgent.includes("iPhone") || userAgent.includes("iPad")) detectedPlatform = "iOS Web 📱";
        else detectedPlatform = "Mobile Web 📱";
      } else if (userAgent.includes("Windows")) {
        detectedPlatform = "Windows Web 💻";
      } else if (userAgent.includes("Macintosh")) {
        detectedPlatform = "Mac Web 💻";
      } else {
        detectedPlatform = "Web 💻";
      }
    }

    // Hash password & create user
    const hashedPassword = await bcrypt.hash(password, 10);
    const signupLocation = getApproximateLocation(req.headers);
    const newUser = await prisma.user.create({
      data: {
        email: cleanEmail,
        password: hashedPassword,
        name: name?.trim() || cleanEmail.split("@")[0],
        plan: "FREE",
        platform: detectedPlatform,
        signupCountry: signupLocation.country,
        signupCity: signupLocation.city,
        signupLatitude: signupLocation.latitude,
        signupLongitude: signupLocation.longitude,
        ...(referredById ? { referredById } : {}),
      } as any,
    });

    // Delete used verification token
    await prisma.verificationToken.deleteMany({ where: { identifier } });

    // Auto-claim any previous guest events & payments purchased with this email
    try {
      const guestPayments = await prisma.payment.findMany({
        where: { buyerEmail: cleanEmail },
        include: { fulfillment: true },
      });

      for (const p of guestPayments) {
        await prisma.payment.update({
          where: { id: p.id },
          data: { userId: newUser.id },
        });

        if (p.fulfillment?.eventId) {
          await prisma.event.update({
            where: { id: p.fulfillment.eventId },
            data: { userId: newUser.id },
          });
        }
      }
    } catch (claimErr) {
      console.warn("[verify-otp] Auto-claim guest events error:", claimErr);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Account verified & created successfully!",
        user: { id: newUser.id, email: newUser.email, name: newUser.name },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Error verifying registration OTP:", err);
    return NextResponse.json(
      { error: "Failed to verify account. Please try again." },
      { status: 500 }
    );
  }
}
