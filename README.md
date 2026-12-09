<!-- File này được sinh từ registry/ bởi scripts/build-readme.mjs. Đừng sửa tay. -->

# Danh bạ MCP Việt Nam

[![Validate](https://github.com/Vienkaka/vn-mcp-directory/actions/workflows/validate.yml/badge.svg)](https://github.com/Vienkaka/vn-mcp-directory/actions/workflows/validate.yml)
![Số MCP server](https://img.shields.io/badge/MCP_server-29-0d6b4e)
[![Giấy phép CC0](https://img.shields.io/badge/d%E1%BB%AF_li%E1%BB%87u-CC0--1.0-lightgrey)](LICENSE)
[![PR chào đón](https://img.shields.io/badge/PR-ch%C3%A0o_%C4%91%C3%B3n-brightgreen)](CONTRIBUTING.md)

Danh bạ mở các MCP server giúp trợ lý AI như Claude, ChatGPT và Cursor làm việc với dịch vụ, dữ liệu và ngôn ngữ Việt Nam.

**[Xem và tìm kiếm trên website](https://vn-mcp-production.up.railway.app)** · **[Thêm MCP server](CONTRIBUTING.md)** · **[Đề xuất mà không cần code](https://github.com/Vienkaka/vn-mcp-directory/issues/new?template=de-xuat-mcp.yml)**

> **MCP là gì?** Model Context Protocol là chuẩn mở để trợ lý AI gọi công cụ bên ngoài.
> Cài một MCP server là trợ lý của bạn có thể, ví dụ, tạo link thanh toán PayOS, tra đơn Giao Hàng Nhanh hay đọc văn bản luật, ngay trong khung chat.

## Mục lục

- [Thanh toán](#thanh-toán) (4)
- [Nhắn tin & CSKH](#nhắn-tin--cskh) (4)
- [Bán hàng](#bán-hàng) (5)
- [Vận chuyển & du lịch](#vận-chuyển--du-lịch) (2)
- [Hoá đơn & thuế](#hoá-đơn--thuế) (1)
- [Tài chính & chứng khoán](#tài-chính--chứng-khoán) (5)
- [Pháp luật & nhà nước](#pháp-luật--nhà-nước) (4)
- [Tiếng Việt](#tiếng-việt) (2)
- [Dữ liệu & tiện ích](#dữ-liệu--tiện-ích) (2)
- [Đang tìm](#đang-tìm)
- [Đóng góp](#đóng-góp)
- [Dùng dữ liệu danh bạ](#dùng-dữ-liệu-danh-bạ)

## Thanh toán

- [**agentpay-vn**](https://github.com/phuocdu/agentpay-vn) `cài trên máy` - Tạo yêu cầu thanh toán VietQR và kiểm tra tiền về cho agent AI, qua dịch vụ AgentPay của tác giả. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/agentpay-vn)
- [**sepay-mcp**](https://github.com/QDuyPhan/sepay-mcp) `máy hoặc URL` - Đọc giao dịch ngân hàng qua SePay, đối soát đơn hàng, tạo mã VietQR và đơn tài khoản ảo. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/sepay-mcp)
- [**vietqr-mcp-toolkit**](https://github.com/tranhoangtu-it/vietqr-mcp-toolkit) `cài trên máy` - Tạo link thanh toán VietQR chuẩn NAPAS và hoá đơn HTML có mã QR để in, không cần thư viện ngoài. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vietqr-mcp-toolkit)
- [**vn-mcp**](https://vn-mcp-production.up.railway.app/servers/vn-mcp) `hosted` `máy hoặc URL` - Kết nối trợ lý AI với PayOS, VNPay, MoMo và Zalo OA/ZNS: tạo link thanh toán, tra giao dịch, gửi tin ZNS. Có bản hosted, đăng ký là dùng. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vn-mcp)

## Nhắn tin & CSKH

- [**ZaloDesk MCP**](https://github.com/zalodesk/zalodesk-mcp) `chính hãng` `qua URL` - Đọc, tìm và trả lời tin nhắn Zalo cá nhân và Zalo OA thông qua ZaloDesk. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/zalodesk-mcp)
- [**Zalo MCP (ardennguyen)**](https://github.com/ardennguyen/zalo-mcp) `máy hoặc URL` - Gói cài sẵn MCP server của zalo-agent-cli, cho tài khoản Zalo cá nhân và OA. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/ardennguyen-zalo-mcp)
- [**Zalo OA/ZNS MCP (nhminhhh)**](https://github.com/nhminhhh/zalo-mcp) `cài trên máy` - Làm việc với Zalo Official Account và ZNS qua API OAuth v4 chính thức: thông tin OA, người quan tâm, hội thoại, bài viết. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/nhminhhh-zalo-mcp)
- [**zalo-agent-cli**](https://github.com/PhucMPham/zalo-agent-cli) `máy hoặc URL` - CLI tự động hoá Zalo có sẵn MCP server: đọc và gửi tin, tìm hội thoại. Tài khoản cá nhân dùng thư viện không chính thức zca-js; OA dùng API chính thức. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/zalo-agent-cli)

## Bán hàng

- [**chotot-cli**](https://github.com/vecyang1/chotot-cli) `cài trên máy` - CLI và MCP server cho Chợ Tốt: tìm tin đăng, xem chi tiết, phân tích giá theo khu vực. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/chotot-cli)
- [**Haravan MCP**](https://github.com/pluginmd/Haravan-MCP) `máy hoặc URL` - Quản lý cửa hàng Haravan với 70 tool: đơn hàng, sản phẩm, khách hàng, tồn kho và phân nhóm khách RFM. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/haravan-mcp)
- [**KiotViet MCP**](https://github.com/haudnn/kiotviet-mcp) `máy hoặc URL` - Truy cập KiotViet Public API: sản phẩm, khách hàng, đơn hàng, chi nhánh và nhóm khách. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/kiotviet-mcp)
- [**Nhanh.vn MCP**](https://github.com/Junokyo/nhanh-mcp) `cài trên máy` - Kết nối trợ lý AI với API bán hàng Nhanh.vn: đơn hàng, doanh thu, sản phẩm bán chạy, tồn kho. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/nhanh-mcp)
- [**Sapo MCP**](https://github.com/nguyennguyenit/Sapo-MCP) `máy hoặc URL` - Kết nối Sapo.vn (POS và bán hàng online) với 105 tool chia theo 4 chế độ. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/sapo-mcp)

## Vận chuyển & du lịch

- [**Ferry VN**](https://github.com/ferry-vn/ferry-sdk) `chính hãng` `cài trên máy` - Lịch tàu cao tốc, sơ đồ ghế, giá vé và đặt vé tàu biển tại Việt Nam. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/ferry-vn)
- [**Vietnam Logistics MCP (GHN)**](https://github.com/KTC81/vietnam-logistics-mcp) `cài trên máy` - Giao Hàng Nhanh: tra đơn, theo dõi nhiều đơn, tính phí ship, tra mã quận huyện phường xã. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vietnam-logistics-mcp)

## Hoá đơn & thuế

- [**Vietnam Tax MCP**](https://github.com/NTP-996/Vietnam-tax-mcp) `qua URL` - Tra cứu văn bản luật thuế, tính thuế GTGT, thuế hộ kinh doanh và hạn nộp tờ khai. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vietnam-tax-mcp)

## Tài chính & chứng khoán

- [**Vimo (Cú Thông Thái)**](https://github.com/cuthongthai-vn/vimo-mcp-server) `chính hãng` `máy hoặc URL` - Tra cứu cổ phiếu, tính thuế thu nhập cá nhân và kiểm tra rủi ro mã số thuế nhà cung cấp, qua máy chủ của Cú Thông Thái. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vimo-mcp-server)
- [**SSI Stock MCP**](https://github.com/archiephan78/ssi-stock-mcp-server) `cài trên máy` - Giá cổ phiếu trong ngày và theo ngày từ SSI FastConnect API. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/ssi-stock-mcp-server)
- [**vn-stock-mcp**](https://github.com/qngoprezzee/vn-stock-mcp) `cài trên máy` - 25 tool phân tích cổ phiếu HOSE, HNX, UPCOM: định giá, dòng tiền khối ngoại, rủi ro, nhật ký giao dịch. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vn-stock-mcp)
- [**vnstock MCP server**](https://github.com/MaoBui2907/vnstock-mcp-server) `máy hoặc URL` - Bọc thư viện vnstock: hồ sơ doanh nghiệp, báo cáo tài chính, quỹ, giá vàng và tỷ giá. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vnstock-mcp-server)
- [**vnstock-agent**](https://github.com/mrgoonie/vnstock-agent) `máy hoặc URL` - Dữ liệu chứng khoán, tỷ giá, crypto và quỹ Việt Nam qua thư viện vnstock (cần API key). [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vnstock-agent)

## Pháp luật & nhà nước

- [**Vietnam Companies & Tenders**](https://github.com/TheCompanyAtlas/vietnam-company-tenders-mcp) `chính hãng` `qua URL` - Tra doanh nghiệp theo tên hoặc mã số thuế, và gói thầu trên hệ thống đấu thầu quốc gia. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vietnam-company-tenders)
- [**Dịch Vụ Công MCP**](https://github.com/phake-studio/mcp-dichvucong) `cài trên máy` - Tra trạng thái hồ sơ trên Cổng Dịch vụ công. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/mcp-dichvucong)
- [**Vietnam Law (Pipeworx)**](https://github.com/pipeworx-io/mcp-vietnam-law) `máy hoặc URL` - Tìm văn bản pháp luật trên Cổng thông tin Chính phủ và lấy nội dung từng điều. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/mcp-vietnam-law)
- [**vnadvise**](https://github.com/henryph24/vnadvise-mcp) `cài trên máy` - Tìm kiếm chỉ đọc trên khoảng 101.700 văn bản pháp luật Việt Nam. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vnadvise-mcp)

## Tiếng Việt

- [**FAS Vietnamese**](https://github.com/faslocalize/fas-vietnamese-mcp) `chính hãng` `máy hoặc URL` - Dịch sang tiếng Việt, kiểm tra và chấm điểm bản dịch theo bộ quy tắc có trích dẫn (một số tool miễn phí). [Chi tiết](https://vn-mcp-production.up.railway.app/servers/fas-vietnamese-mcp)
- [**OpenCidian**](https://github.com/OpenCidian/opencidian-mcp) `chính hãng` `qua URL` - Từ điển Hán Việt mở: âm Hán Việt, pinyin, phân tích chữ và chú giải văn bản. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/opencidian-mcp)

## Dữ liệu & tiện ích

- [**Vietnam Address**](https://github.com/amItuff/vietnam-address-mcp) `cài trên máy` - Chuyển địa chỉ cũ sang cấu trúc 34 tỉnh thành năm 2025, chạy offline. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vietnam-address-mcp)
- [**vn-skills**](https://github.com/beiryu/vn-skills) `cài trên máy` - Tiện ích Việt Nam: tạo VietQR, đổi địa chỉ sang 34 tỉnh mới, kiểm tra mã số thuế và CCCD, đọc số thành chữ, lịch âm. [Chi tiết](https://vn-mcp-production.up.railway.app/servers/vn-skills)

Nhãn: `chính hãng` là do chính công ty sở hữu dịch vụ phát hành; `hosted` là dùng được ngay qua URL trên website, không cần tự cài.
Danh bạ chỉ liệt kê, không kiểm định mã nguồn của từng dự án: hãy đọc kỹ trước khi đưa key thật vào.

## Đang tìm

Chưa có trong danh bạ.
Nếu bạn biết hoặc đang làm MCP server cho các dịch vụ này, hãy thêm vào:

- Giao Hàng Tiết Kiệm, Viettel Post, J&T Express
- Hoá đơn điện tử: MISA meInvoice, Viettel S-Invoice, VNPT Invoice
- Shopee, Lazada, TikTok Shop (người bán Việt Nam)
- ZaloPay, ShopeePay và open API của ngân hàng
- Phần mềm kế toán và quản trị: MISA AMIS, Base.vn, Fast

## Đóng góp

Mỗi MCP server là một file YAML ngắn trong [`registry/`](registry).
Có ba cách, từ dễ tới khó:

1. **Điền form trên [website](https://vn-mcp-production.up.railway.app/contribute)**: form kiểm tra dữ liệu, tạo sẵn file và mở Pull Request giúp bạn.
2. **[Gửi đề xuất qua issue](https://github.com/Vienkaka/vn-mcp-directory/issues/new?template=de-xuat-mcp.yml)** nếu bạn không quen GitHub; người duy trì sẽ thêm giúp.
3. **Tự tạo file** theo hướng dẫn trong [CONTRIBUTING.md](CONTRIBUTING.md).

CI kiểm tra mọi Pull Request và báo lỗi bằng tiếng Việt.
Sau khi được merge, mục mới hiện trên website trong vòng 10 phút.
Thấy thông tin sai hoặc dự án đã ngừng? [Báo cho chúng tôi](https://github.com/Vienkaka/vn-mcp-directory/issues/new?template=bao-sai.yml).

## Dùng dữ liệu danh bạ

- JSON: [`https://vn-mcp-production.up.railway.app/api/servers.json`](https://vn-mcp-production.up.railway.app/api/servers.json), cho phép gọi từ trình duyệt (CORS).
- YAML gốc: thư mục [`registry/`](registry).

Dữ liệu được phát hành theo [CC0 1.0](LICENSE): dùng tự do, không cần xin phép.
