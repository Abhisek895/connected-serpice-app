ALTER TABLE "User"
  ADD COLUMN "signupCountry" TEXT,
  ADD COLUMN "signupCity" TEXT,
  ADD COLUMN "signupLatitude" DOUBLE PRECISION,
  ADD COLUMN "signupLongitude" DOUBLE PRECISION;

ALTER TABLE "Response"
  ADD COLUMN "latitude" DOUBLE PRECISION,
  ADD COLUMN "longitude" DOUBLE PRECISION;

CREATE INDEX "User_signupCountry_signupCity_idx"
  ON "User"("signupCountry", "signupCity");

CREATE INDEX "Response_country_city_idx"
  ON "Response"("country", "city");