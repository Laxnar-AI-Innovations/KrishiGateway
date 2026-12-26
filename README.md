# KrishiGateway

Local seller and buyer marketplace for Phase 1.

## Run locally

1. Install PostgreSQL 16 and create a database named `krishigateway`.
2. Copy `.env.example` to `.env` and to `apps/api/.env`. Update `DATABASE_URL` if your local Postgres user or password is different.
3. Copy `apps/web/.env.example` to `apps/web/.env.local`.
4. `npm install`
5. `npm run build --workspace=packages/shared`
6. `npm run db:generate`
7. From `apps/api`: `npx prisma migrate deploy`
8. `npm run db:seed`
9. `npm run dev:api`
10. `npm run dev:web`

Web: http://localhost:3000  
API: http://localhost:4000/api/v1

Admin seed: phone `9999999999`, password `Admin@12345`. OTP is shown on screen while `OTP_DEV_FALLBACK=true`.

Demo accounts, OTP login:
- Manufacturer seller `9000000001` GreenHarvest Mills
- Distributor seller `9000000002` AgriLink Distributors
- Retailer seller `9000000003` VillageMart Retail
- Farmer buyer `9000000004`
- Distributor buyer `9000000005`
- Retailer buyer `9000000006`
- Manufacturer seller `9000000008` Narmada Seed Co
- Distributor seller `9000000009` JalDhara Irrigation
- Manufacturer seller `9000000010` Punjab Agro Inputs
- Manufacturer seller `9000000011` Sahyadri Crop Care
- Distributor seller `9000000012` Deccan Farm Tools
- Retailer seller `9000000013` KisanMitra Retail
- Manufacturer seller `9000000014` Ganga Bio Organics

Local checkout uses a marked non-production payment stub. Production must never simulate successful payments.
