pnpm create next-app@latest project_name

pnpm add prisma @prisma/client
pnpm add -D typescript ts-node @types/node
npx prisma init
//.env file avec inventory_db => container_name dans docker
DATABASE_URL="postgresql://postgres:root@localhost:5432/inventory_db?schema=public"

pnpm add dotenv

npx prisma generate

crée lib/prisma.ts
ET METTRE CE CODE DANS lib/prisma.ts :
// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prisma =
globalForPrisma.prisma ??
new PrismaClient({
log: ["query", "info", "warn", "error"],
});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

import { defineConfig, env } from "prisma/config";
import dotenv from "dotenv";

dotenv.config(); // charge les variables depuis .env

METTRE CE CODE DANS prisma.config.ts
// prisma.config.ts
import { defineConfig, env } from "prisma/config";
import dotenv from "dotenv";

dotenv.config(); // charge les variables depuis .env

export default defineConfig({
schema: "prisma/schema.prisma",
migrations: {
path: "prisma/migrations",
},
engine: "classic",
datasource: {
url: env("DATABASE_URL"),
},
});

npx prisma migrate dev --name init

pnpm add @tanstack/react-query
pnpm add lucide-react
pnpm add react-hot-toast

pnpm add bcryptjs jsonwebtoken
pnpm add -D @types/jsonwebtoken<!-- pnpm add yup -->
pnpm add formik yup @hookform/resolvers yup-locales

<!-- https://flyonui.com/docs/framework-integrations/nextjs/?theme=light -->

λ pnpm add flyonui
