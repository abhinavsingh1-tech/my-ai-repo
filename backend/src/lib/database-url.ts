import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

function resolveBackendRoot() {
  const cwd = process.cwd();

  // Running from backend directory.
  if (fs.existsSync(path.join(cwd, "prisma", "schema.prisma"))) {
    return cwd;
  }

  // Running from repository root.
  if (fs.existsSync(path.join(cwd, "backend", "prisma", "schema.prisma"))) {
    return path.join(cwd, "backend");
  }

  // Fallback for uncommon execution contexts.
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(currentDir, "../..");
}

export function getDatabaseUrl() {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const backendRoot = resolveBackendRoot();
  const defaultDbPath = path.join(backendRoot, "dev.db").replace(/\\/g, "/");
  return `file:${defaultDbPath}`;
}