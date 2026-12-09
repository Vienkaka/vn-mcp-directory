// Shared by validate.mjs, build-readme.mjs and check-links.mjs.
// Keep the schema in sync with src/directory/schema.ts in the vn-mcp platform: the website rejects
// the whole registry (and keeps showing the previous one) if any file fails its schema.
import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";

z.config(z.locales.vi());

export const REGISTRY_DIR = new URL("../registry/", import.meta.url).pathname;

export const CATEGORIES = {
  payments: "Thanh toán",
  messaging: "Nhắn tin & CSKH",
  ecommerce: "Bán hàng",
  logistics: "Vận chuyển & du lịch",
  "invoice-tax": "Hoá đơn & thuế",
  "finance-markets": "Tài chính & chứng khoán",
  "legal-government": "Pháp luật & nhà nước",
  language: "Tiếng Việt",
  "data-utilities": "Dữ liệu & tiện ích",
  other: "Khác",
};

export const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/;

/** Entries for connectors hosted on the vn-mcp platform; contributors should not set `hosted`. */
const HOSTED_SLUGS = new Set(["vn-mcp"]);

/** Rendered as links on the site: only https, never javascript: or other schemes. */
const httpsUrl = z
  .string()
  .url()
  .refine((url) => url.startsWith("https://"), "Dùng link https");

export const entrySchema = z
  .object({
    name: z.string().trim().min(2).max(60),
    description: z.string().trim().min(20).max(300),
    category: z.enum(Object.keys(CATEGORIES)),
    repository: httpsUrl,
    homepage: httpsUrl.optional(),
    author: z.string().trim().min(1).max(60),
    official: z.boolean().default(false),
    transport: z.enum(["stdio", "http", "both"]),
    install: z.string().trim().max(300).optional(),
    remoteUrl: httpsUrl.optional(),
    language: z.string().trim().max(30).optional(),
    license: z.string().trim().max(40).optional(),
    tools: z.array(z.string().trim().min(1).max(80)).max(12).default([]),
    hosted: z.enum(["payos", "vnpay", "momo", "zalo"]).array().optional(),
    addedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Ngày dạng YYYY-MM-DD"),
  })
  .strict();

/**
 * Reads and validates every file in registry/. Returns all problems at once so a contributor
 * can fix everything in one go.
 */
export async function loadRegistry(dir = REGISTRY_DIR) {
  const all = (await readdir(dir)).sort();
  const problems = all
    .filter((file) => !file.endsWith(".yaml"))
    .map((file) => `${file}: chỉ chấp nhận file .yaml trong registry/`);
  const entries = [];
  const repositories = new Map();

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
        const field = issue.path.join(".");
        const missing =
          field &&
          raw &&
          typeof raw === "object" &&
          raw[issue.path[0]] === undefined;
        problems.push(
          `${file}: ${field || "(gốc)"}: ${missing ? "còn thiếu (bắt buộc)" : issue.message}`,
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
    entries.push({ ...result.data, slug });
  }
  return { entries, problems };
}
