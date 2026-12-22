const { execFileSync } = require("node:child_process");
const { PrismaClient } = require("@prisma/client");

const prismaCliPath = require.resolve("prisma/build/index.js");

function runPrisma(args) {
  execFileSync(process.execPath, [prismaCliPath, ...args], { stdio: "inherit" });
}

function schemaMatchesDatabase(schemaPath, databaseUrl) {
  try {
    execFileSync(process.execPath, [
      prismaCliPath,
      "migrate",
      "diff",
      "--from-schema-datamodel",
      schemaPath,
      "--to-url",
      databaseUrl,
      "--exit-code",
    ], { stdio: "pipe" });
    return true;
  } catch (error) {
    if (error.status === 2) return false;
    throw new Error(`Schema comparison failed (Prisma migrate diff exited ${error.status ?? "unknown"}).`);
  }
}

async function main() {
  const prisma = new PrismaClient();
  let userTable;
  let migrationTable;
  let appliedMigrations = [];

  try {
    const [state] = await prisma.$queryRaw`
      SELECT
        to_regclass('public."User"')::text AS "userTable",
        to_regclass('public."_prisma_migrations"')::text AS "migrationTable"
    `;

    userTable = state?.userTable;
    migrationTable = state?.migrationTable;

    if (!userTable) return;

    if (migrationTable) {
      appliedMigrations = await prisma.$queryRaw`
        SELECT migration_name
        FROM public."_prisma_migrations"
        WHERE rolled_back_at IS NULL
        ORDER BY started_at
      `;
    }
  } finally {
    await prisma.$disconnect();
  }

  if (appliedMigrations.some((migration) => migration.migration_name === "0_baseline")) return;
  if (appliedMigrations.length > 0) {
    throw new Error("Existing Prisma migration history has no 0_baseline entry; refusing automatic baselining.");
  }

  const databaseUrl = process.env.DIRECT_URL || process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL or DIRECT_URL is required for baseline verification.");

  const matchesPreviousSchema = schemaMatchesDatabase("prisma/migrations/0_baseline/schema.prisma", databaseUrl);
  const matchesCurrentSchema = matchesPreviousSchema
    ? false
    : schemaMatchesDatabase("prisma/schema.prisma", databaseUrl);

  if (!matchesPreviousSchema && !matchesCurrentSchema) {
    throw new Error("Existing database does not match either checked-in baseline schema; refusing automatic baselining.");
  }

  runPrisma(["migrate", "resolve", "--applied", "0_baseline"]);
}

main().catch((error) => {
  console.error("Safe Prisma baseline check failed:", error.message);
  process.exitCode = 1;
});