import { PrismaClient } from "../generated/prisma";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";
import path from "path";

const globalForPrisma = globalThis;

function createPrismaClient() {
  const dbUrl =
    process.env.DATABASE_URL ??
    `file:${path.join(process.cwd(), "dev.db")}`;

  const libsql = createClient({ url: dbUrl });
  const adapter = new PrismaLibSql(libsql);
  return new PrismaClient({ adapter });
}

const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
