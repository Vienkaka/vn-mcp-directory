# Đóng góp vào danh bạ MCP Việt Nam

Danh bạ trên website vn-mcp được tạo từ các file trong thư mục `registry/` của repo này.
Mỗi MCP server là một file YAML.
Muốn thêm hoặc sửa một server, mở Pull Request sửa file trong thư mục này.

## Cách nhanh nhất

Vào trang `/contribute` trên website, điền form, rồi bấm "Mở Pull Request trên GitHub".
Trang kiểm tra dữ liệu bằng đúng bộ quy tắc mà CI dùng, nên PR tạo từ đó thường qua kiểm tra ngay.

## Thêm file bằng tay

Tạo `registry/<ma-dinh-danh>.yaml`, ví dụ `registry/ghtk-mcp.yaml`:

```yaml
name: GHTK MCP
description: Tạo và tra cứu đơn Giao Hàng Tiết Kiệm từ trợ lý AI.
category: logistics
repository: https://github.com/example/ghtk-mcp
author: example
official: false
transport: stdio
install: npx -y ghtk-mcp
language: TypeScript
license: MIT
tools:
  - ghtk_create_order
  - ghtk_track_order
addedAt: "2026-12-08"
```

| Trường                | Bắt buộc | Ghi chú                                                                                                                                        |
| --------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                | có       | 2-60 ký tự                                                                                                                                     |
| `description`         | có       | Tiếng Việt, 20-300 ký tự, mô tả trung thực                                                                                                     |
| `category`            | có       | `payments`, `messaging`, `ecommerce`, `logistics`, `invoice-tax`, `finance-markets`, `legal-government`, `language`, `data-utilities`, `other` |
| `repository`          | có       | Link https tới mã nguồn hoặc tài liệu; mỗi repo chỉ một mục                                                                                    |
| `author`              | có       | Tên người hoặc tổ chức phát hành                                                                                                               |
| `official`            | không    | `true` khi chính công ty sở hữu dịch vụ phát hành                                                                                              |
| `transport`           | có       | `stdio` (cài trên máy), `http` (qua URL) hoặc `both`                                                                                           |
| `install`             | không    | Lệnh cài, chép đúng từ README                                                                                                                  |
| `remoteUrl`           | không    | URL MCP nếu server chạy sẵn trên mạng                                                                                                          |
| `language`, `license` | không    |                                                                                                                                                |
| `tools`               | không    | Tối đa 12 tên tool tiêu biểu                                                                                                                   |
| `addedAt`             | có       | Ngày thêm, dạng `YYYY-MM-DD`                                                                                                                   |

Tên file là mã định danh: chữ thường, số và dấu gạch ngang, 3-60 ký tự.
Trường `hosted` chỉ dành cho các connector chạy trên nền tảng này; đừng đặt trường đó.

## Tiêu chí

- Là MCP server thật, có mã nguồn hoặc tài liệu công khai.
- Liên quan tới dịch vụ, dữ liệu hoặc ngôn ngữ Việt Nam.
- Không trùng repo với mục đã có.

CI chạy `npm run validate` trên mọi PR và báo mọi lỗi định dạng cùng lúc.
Chạy thử trên máy: `npm ci && npm run validate`.

Sau khi PR được merge, website tự cập nhật trong vòng 10 phút.
