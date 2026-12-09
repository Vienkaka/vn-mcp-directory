// Validates every registry/*.yaml file and prints all problems at once.
// Keep this schema in sync with src/directory/schema.ts in the vn-mcp platform: the site rejects
// the whole registry (and keeps showing the previous one) if a file fails its schema.
import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";

const CATEGORIES = [
  "payments",
  "messaging",
  "ecommerce",
  "logistics",
  "invoice-tax",
  "finance-markets",
  "legal-government",
  "language",
  "data-utilities",
  "other",
];
const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/;
/** Entries for connectors hosted on the vn-mcp platform; contributors should not set `hosted`. */
const HOSTED_SLUGS = new Set(["vn-mcp"]);

const entrySchema = z
  .object({
    name: z.string().trim().min(2).max(60),
    description: z.string().trim().min(20).max(300),
    category: z.enum(CATEGORIES),
    repository: z
      .string()
      .url()
      .refine((url) => url.startsWith("https://"), "Dùng link https"),
    homepage: z.string().url().optional(),
    author: z.string().trim().min(1).max(60),
    official: z.boolean().default(false),
    transport: z.enum(["stdio", "http", "both"]),
    install: z.string().trim().max(300).optional(),
    remoteUrl: z.string().url().optional(),
    language: z.string().trim().max(30).optional(),
    license: z.string().trim().max(40).optional(),
    tools: z.array(z.string().trim().min(1).max(80)).max(12).default([]),
    hosted: z.enum(["payos", "vnpay", "momo", "zalo"]).array().optional(),
    addedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Ngày dạng YYYY-MM-DD"),
  })
  .strict();

const dir = new URL("../registry/", import.meta.url).pathname;
const all = (await readdir(dir)).sort();
const problems = all
  .filter((file) => !file.endsWith(".yaml"))
  .map((file) => `${file}: chỉ chấp nhận file .yaml trong registry/`);
const repositories = new Map();
let count = 0;

for (const file of all.filter((name) => name.endsWith(".yaml"))) {
  const slug = basename(file, ".yaml");
  if (!SLUG_PATTERN.test(slug)) {
    problems.push(
      `${file}: tên file phải là chữ thường, số và dấu gạch ngang (3-60 ký tự)`,
    );
    continue;
  }
  let raw;
  try {
    raw = parse(await readFile(join(dir, file), "utf8"));
  } catch (error) {
    problems.push(`${file}: YAML không hợp lệ (${error.message})`);
    continue;
  }
  const result = entrySchema.safeParse(raw);
  if (!result.success) {
    for (const issue of result.error.issues) {
      problems.push(
        `${file}: ${issue.path.join(".") || "(gốc)"}: ${issue.message}`,
      );
    }
    continue;
  }
  if (result.data.hosted && !HOSTED_SLUGS.has(slug)) {
    problems.push(
      `${file}: hosted: chỉ dành cho connector chạy trên nền tảng vn-mcp, hãy bỏ trường này`,
    );
  }
  const repository = result.data.repository.toLowerCase().replace(/\/$/, "");
  if (repositories.has(repository)) {
    problems.push(
      `${file}: repository trùng với ${repositories.get(repository)}`,
    );
    continue;
  }
  repositories.set(repository, file);
  count++;
}

if (problems.length > 0) {
  console.error(
    `Danh bạ có ${problems.length} lỗi:\n- ${problems.join("\n- ")}`,
  );
  process.exit(1);
}
console.log(`${count} mục hợp lệ.`);
