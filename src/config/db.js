import { PrismaClient } from "../generated/prisma/index.js";
import { constants } from "./constants.js";

const globalForPrisma = globalThis;

export const db = globalForPrisma.prisma || new PrismaClient();

if (constants.nodeEnv !== "production") globalForPrisma.prisma = db;
