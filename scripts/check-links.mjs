// Checks every link in the registry and prints a Markdown report of the broken ones.
// GitHub repositories are checked through the API (set GITHUB_TOKEN to avoid the 60/hour limit),
// which also catches archived and renamed repositories.
// Usage: node scripts/check-links.mjs [report.md]  - writes the report only when something is wrong.
import { writeFile } from "node:fs/promises";
import { loadRegistry } from "./registry.mjs";

const token = process.env.GITHUB_TOKEN;
const { entries } = await loadRegistry();

async function checkGithub(owner, repo) {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}`,
    {
      headers: {
        accept: "application/vnd.github+json",
        "user-agent": "vn-mcp-directory-link-check",
        ...(token && { authorization: `Bearer ${token}` }),
      },
    },
  );
  if (response.status === 404)
    return "repo không còn tồn tại hoặc đã chuyển sang private";
  if (!response.ok) throw new Error(`GitHub API ${response.status}`);
  const data = await response.json();
  if (data.archived)
    return "repo đã được lưu trữ (archived), có thể đã ngừng phát triển";
  if (data.full_name.toLowerCase() !== `${owner}/${repo}`.toLowerCase()) {
    return `repo đã đổi tên thành ${data.full_name}, cập nhật link`;
  }
  return null;
}

async function checkUrl(url) {
  const github = /^https:\/\/github\.com\/([^/]+)\/([^/#?]+)\/?$/.exec(url);
  if (github) return checkGithub(github[1], github[2].replace(/\.git$/, ""));
  try {
    const response = await fetch(url, {
      redirect: "follow",
      headers: { "user-agent": "vn-mcp-directory-link-check" },
      signal: AbortSignal.timeout(15_000),
    });
    return response.status >= 400 ? `trả về HTTP ${response.status}` : null;
  } catch (error) {
    return `không truy cập được (${error.cause?.code ?? error.message})`;
  }
}

const problems = [];
for (const entry of entries) {
  for (const field of ["repository", "homepage"]) {
    const url = entry[field];
    if (!url) continue;
    const problem = await checkUrl(url);
    if (problem) problems.push({ slug: entry.slug, field, url, problem });
  }
}

if (problems.length === 0) {
  console.log(`Tất cả link của ${entries.length} mục đều ổn.`);
} else {
  const report = [
    `Kiểm tra link định kỳ thấy ${problems.length} vấn đề:`,
    "",
    "| Mục | Trường | Vấn đề |",
    "| --- | --- | --- |",
    ...problems.map(
      (item) =>
        `| [\`${item.slug}\`](registry/${item.slug}.yaml) | [${item.field}](${item.url}) | ${item.problem} |`,
    ),
    "",
    "Sửa file tương ứng trong `registry/`, hoặc xoá mục nếu dự án đã ngừng.",
  ].join("\n");
  console.log(report);
  if (process.argv[2]) await writeFile(process.argv[2], report);
}
