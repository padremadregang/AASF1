import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Sin .env (por ejemplo en una instalación nueva) se usa la base local.
    url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
  },
});
