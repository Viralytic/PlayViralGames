// Applies db/*.sql to DATABASE_URL. Usage: npm run db:migrate
import { readdir, readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (run `vercel env pull` first)");
const sql = neon(url);

const dir = new URL("../db/", import.meta.url);
for (const file of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) {
  const text = await readFile(new URL(file, dir), "utf8");
  for (const stmt of text.split(/;\s*$/m).map((s) => s.trim()).filter(Boolean)) {
    await sql.query(stmt);
  }
  console.log(`applied ${file}`);
}
