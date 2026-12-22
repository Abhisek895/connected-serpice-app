ALTER TABLE "User"
  ADD COLUMN IF NOT EXISTS "signupCountry" TEXT,
  ADD COLUMN IF NOT EXISTS "signupCity" TEXT,
  ADD COLUMN IF NOT EXISTS "signupLatitude" DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS "signupLongitude" DOUBLE PRECISION;

ALTER TABLE "Response"
  ADD COLUMN IF NOT EXISTS "latitude" DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS "longitude" DOUBLE PRECISION;

CREATE INDEX IF NOT EXISTS "User_signupCountry_signupCity_idx"
  ON "User"("signupCountry", "signupCity");

CREATE INDEX IF NOT EXISTS "Response_country_city_idx"
  ON "Response"("country", "city");