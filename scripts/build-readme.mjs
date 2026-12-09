// Generates README.md from registry/. Run `npm run readme` after editing the registry, or let the
// workflow on main do it. `--check` exits 1 when README.md is out of date.
import { readFile, writeFile } from "node:fs/promises";
import { CATEGORIES, loadRegistry } from "./registry.mjs";

export const SITE = "https://vn-mcp-production.up.railway.app";
const REPO = "Vienkaka/vn-mcp-directory";
const README = new URL("../README.md", import.meta.url).pathname;

/** Services people ask about that the directory does not list yet. Remove one once it is added. */
const WANTED = [
  "Giao Hàng Tiết Kiệm, Viettel Post, J&T Express",
  "Hoá đơn điện tử: MISA meInvoice, Viettel S-Invoice, VNPT Invoice",
  "Shopee, Lazada, TikTok Shop (người bán Việt Nam)",
  "ZaloPay, ShopeePay và open API của ngân hàng",
  "Phần mềm kế toán và quản trị: MISA AMIS, Base.vn, Fast",
];

const TRANSPORT = {
  stdio: "cài trên máy",
  http: "qua URL",
  both: "máy hoặc URL",
};

const { entries, problems } = await loadRegistry();
if (problems.length > 0) {
  console.error(
    `Sửa lỗi danh bạ trước (npm run validate):\n- ${problems.join("\n- ")}`,
  );
  process.exit(1);
}

/** GitHub's heading anchors: lower case, punctuation dropped, letters with diacritics kept. */
const anchor = (label) =>
  label
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
const escape = (text) => text.replace(/([\\`*_[\]<>|])/g, "\\$1");

const byCategory = Object.keys(CATEGORIES)
  .map((id) => ({
    id,
    label: CATEGORIES[id],
    items: entries
      .filter((entry) => entry.category === id)
      .sort(
        (a, b) =>
          Number(b.official) - Number(a.official) ||
          a.name.localeCompare(b.name, "vi"),
      ),
  }))
  .filter((group) => group.items.length > 0);

const line = (entry) => {
  const tags = [
    entry.official && "`chính hãng`",
    entry.hosted && "`hosted`",
    `\`${TRANSPORT[entry.transport]}\``,
  ].filter(Boolean);
  return `- [**${escape(entry.name)}**](${entry.repository}) ${tags.join(" ")} - ${escape(
    entry.description,
  )} [Chi tiết](${SITE}/servers/${entry.slug})`;
};

const readme = `<!-- File này được sinh từ registry/ bởi scripts/build-readme.mjs. Đừng sửa tay. -->

# Danh bạ MCP Việt Nam

[![Validate](https://github.com/${REPO}/actions/workflows/validate.yml/badge.svg)](https://github.com/${REPO}/actions/workflows/validate.yml)
![Số MCP server](https://img.shields.io/badge/MCP_server-${entries.length}-0d6b4e)
[![Giấy phép CC0](https://img.shields.io/badge/d%E1%BB%AF_li%E1%BB%87u-CC0--1.0-lightgrey)](LICENSE)
[![PR chào đón](https://img.shields.io/badge/PR-ch%C3%A0o_%C4%91%C3%B3n-brightgreen)](CONTRIBUTING.md)

Danh bạ mở các MCP server giúp trợ lý AI như Claude, ChatGPT và Cursor làm việc với dịch vụ, dữ liệu và ngôn ngữ Việt Nam.

**[Xem và tìm kiếm trên website](${SITE})** · **[Thêm MCP server](CONTRIBUTING.md)** · **[Đề xuất mà không cần code](https://github.com/${REPO}/issues/new?template=de-xuat-mcp.yml)**

> **MCP là gì?** Model Context Protocol là chuẩn mở để trợ lý AI gọi công cụ bên ngoài.
> Cài một MCP server là trợ lý của bạn có thể, ví dụ, tạo link thanh toán PayOS, tra đơn Giao Hàng Nhanh hay đọc văn bản luật, ngay trong khung chat.

## Mục lục

${byCategory.map((group) => `- [${group.label}](#${anchor(group.label)}) (${group.items.length})`).join("\n")}
- [Đang tìm](#${anchor("Đang tìm")})
- [Đóng góp](#${anchor("Đóng góp")})
- [Dùng dữ liệu danh bạ](#${anchor("Dùng dữ liệu danh bạ")})

${byCategory
  .map((group) => `## ${group.label}\n\n${group.items.map(line).join("\n")}`)
  .join("\n\n")}

Nhãn: \`chính hãng\` là do chính công ty sở hữu dịch vụ phát hành; \`hosted\` là dùng được ngay qua URL trên website, không cần tự cài.
Danh bạ chỉ liệt kê, không kiểm định mã nguồn của từng dự án: hãy đọc kỹ trước khi đưa key thật vào.

## Đang tìm

Chưa có trong danh bạ.
Nếu bạn biết hoặc đang làm MCP server cho các dịch vụ này, hãy thêm vào:

${WANTED.map((item) => `- ${item}`).join("\n")}

## Đóng góp

Mỗi MCP server là một file YAML ngắn trong [\`registry/\`](registry).
Có ba cách, từ dễ tới khó:

1. **Điền form trên [website](${SITE}/contribute)**: form kiểm tra dữ liệu, tạo sẵn file và mở Pull Request giúp bạn.
2. **[Gửi đề xuất qua issue](https://github.com/${REPO}/issues/new?template=de-xuat-mcp.yml)** nếu bạn không quen GitHub; người duy trì sẽ thêm giúp.
3. **Tự tạo file** theo hướng dẫn trong [CONTRIBUTING.md](CONTRIBUTING.md).

CI kiểm tra mọi Pull Request và báo lỗi bằng tiếng Việt.
Sau khi được merge, mục mới hiện trên website trong vòng 10 phút.
Thấy thông tin sai hoặc dự án đã ngừng? [Báo cho chúng tôi](https://github.com/${REPO}/issues/new?template=bao-sai.yml).

## Dùng dữ liệu danh bạ

- JSON: [\`${SITE}/api/servers.json\`](${SITE}/api/servers.json), cho phép gọi từ trình duyệt (CORS).
- YAML gốc: thư mục [\`registry/\`](registry).

Dữ liệu được phát hành theo [CC0 1.0](LICENSE): dùng tự do, không cần xin phép.
`;

if (process.argv.includes("--check")) {
  const current = await readFile(README, "utf8").catch(() => "");
  if (current !== readme) {
    console.error("README.md chưa cập nhật. Chạy: npm run readme");
    process.exit(1);
  }
  console.log("README.md đã cập nhật.");
} else {
  await writeFile(README, readme);
  console.log(`Đã viết README.md với ${entries.length} mục.`);
}
