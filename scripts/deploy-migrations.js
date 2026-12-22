const { execFileSync } = require("node:child_process");
const { resolve } = require("node:path");

const prismaCliPath = require.resolve("prisma/build/index.js");

function main() {
  if (process.env.VERCEL_ENV !== "production") {
    console.log("Skipping database migrations outside the Vercel Production environment.");
    return;
  }

  execFileSync(process.execPath, [resolve(__dirname, "baseline-existing-db.js")], { stdio: "inherit" });
  execFileSync(process.execPath, [prismaCliPath, "migrate", "deploy"], { stdio: "inherit" });
}

try {
  main();
} catch (error) {
  console.error("Production database migration step failed.");
  process.exitCode = 1;
}