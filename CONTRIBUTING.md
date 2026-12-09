# Đóng góp vào danh bạ MCP Việt Nam

Cảm ơn bạn đã muốn đóng góp!
Mỗi MCP server trong danh bạ là một file YAML ngắn trong thư mục [`registry/`](registry).
`README.md` và website được sinh từ các file này, nên bạn chỉ cần thêm hoặc sửa đúng một file.

## Ba cách đóng góp

1. **Form trên website** (dễ nhất): vào [trang Đóng góp](https://vn-mcp-production.up.railway.app/contribute), điền thông tin, bấm "Mở Pull Request trên GitHub".
   Form kiểm tra dữ liệu bằng đúng quy tắc của CI nên PR thường qua ngay.
2. **[Gửi đề xuất qua issue](https://github.com/Vienkaka/vn-mcp-directory/issues/new?template=de-xuat-mcp.yml)**: chỉ cần link và vài câu mô tả, người duy trì sẽ tạo file giúp.
3. **Tự tạo file**: làm theo hướng dẫn bên dưới.

## Tự tạo file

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
addedAt: "2026-12-09"
```

| Trường                | Bắt buộc | Ghi chú                                                                                                                                        |
| --------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                | có       | 2-60 ký tự                                                                                                                                     |
| `description`         | có       | Tiếng Việt, 20-300 ký tự, nói rõ server làm được gì                                                                                            |
| `category`            | có       | `payments`, `messaging`, `ecommerce`, `logistics`, `invoice-tax`, `finance-markets`, `legal-government`, `language`, `data-utilities`, `other` |
| `repository`          | có       | Link https tới mã nguồn hoặc tài liệu; mỗi repo chỉ một mục                                                                                    |
| `author`              | có       | Tên người hoặc tổ chức phát hành                                                                                                               |
| `official`            | không    | `true` khi chính công ty sở hữu dịch vụ phát hành                                                                                              |
| `transport`           | có       | `stdio` (cài trên máy), `http` (qua URL) hoặc `both`                                                                                           |
| `install`             | không    | Lệnh cài, chép đúng từ README của dự án                                                                                                        |
| `remoteUrl`           | không    | URL MCP (https) nếu server chạy sẵn trên mạng                                                                                                  |
| `homepage`            | không    | Trang giới thiệu (https)                                                                                                                       |
| `language`, `license` | không    | Ngôn ngữ lập trình và giấy phép, ví dụ `TypeScript`, `MIT`                                                                                     |
| `tools`               | không    | Tối đa 12 tên tool tiêu biểu                                                                                                                   |
| `addedAt`             | có       | Ngày thêm, dạng `YYYY-MM-DD`                                                                                                                   |

Tên file là mã định danh: chữ thường, số và dấu gạch ngang, 3-60 ký tự.
Trường `hosted` chỉ dành cho connector chạy trên nền tảng vn-mcp; đừng đặt trường đó.
Đừng sửa `README.md`: file này được sinh lại tự động sau khi PR được merge.

Kiểm tra trên máy trước khi gửi (cần Node.js 20 trở lên):

```bash
npm ci
npm run validate   # báo mọi lỗi cùng lúc, bằng tiếng Việt
```

## Tiêu chí nhận

- Là MCP server thật, có mã nguồn hoặc tài liệu công khai.
- Liên quan tới dịch vụ, dữ liệu hoặc ngôn ngữ Việt Nam.
- Mô tả trung thực; nếu server cần tài khoản trả phí hoặc dùng API không chính thức, hãy ghi rõ.
- Không trùng repo với mục đã có.

Danh bạ chỉ liệt kê, không kiểm định mã nguồn.
Người duy trì sẽ xem qua repo trước khi merge và có thể từ chối mục trông như spam, quảng cáo hoặc không an toàn.

## Sau khi gửi

1. CI chạy `npm run validate` và báo lỗi ngay trong PR.
2. Người duy trì xem và merge.
3. README được sinh lại, và website cập nhật trong vòng 10 phút.

Mỗi tuần, một workflow kiểm tra tất cả link trong danh bạ và mở issue nếu repo bị xoá, chuyển chỗ hoặc lưu trữ.

Khi tham gia, bạn đồng ý với [quy tắc ứng xử](CODE_OF_CONDUCT.md) và đồng ý phát hành phần đóng góp theo [CC0 1.0](LICENSE).
