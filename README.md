<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Đếm Ngày Yêu

Nhật ký cặp đôi, bộ đếm thời gian, ảnh và kế hoạch hẹn hò.


## Demo

<p align="center"><img src="img/web-mau.webp" width="880" alt="Đếm Ngày Yêu"></p>

Ảnh web mẫu có sẵn.

[Mở demo / xem bản phát hành](https://duongdvh.github.io/DemNgayYeu/?demo=1#today)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Dành cho các cặp đôi lưu kỷ niệm, xem cột mốc và tìm hoạt động cùng nhau.

## Tính năng chính

- Bộ đếm thời gian theo giờ Việt Nam, cột mốc, ảnh, nhật ký và lời nhắn.
- Câu hỏi/ngày hẹn, vòng quay, voucher, checklist, trò chơi, ảnh Story.
- Bốn theme, nhạc cục bộ và sao lưu/khôi phục JSON; bản demo tách dữ liệu.

## Công nghệ sử dụng

HTML, CSS, JavaScript, localStorage, GitHub Pages.

## Yêu cầu hệ thống và cài đặt

Cần trình duyệt hiện đại. Không cần npm hoặc build. Để thử qua HTTP cục bộ, cài Git và Python 3 rồi chạy:

```bash
git clone https://github.com/duongdvh/DemNgayYeu.git
cd DemNgayYeu
python -m http.server 8080
```

Mở http://localhost:8080/. Windows có thể dùng `py -m http.server 8080`.

## Cách dùng

Mở demo, chọn tâm trạng, lưu ý tưởng hẹn hò rồi mở kế hoạch. Trong bản chính, dùng Chỉnh tên và ngày bắt đầu, Cài đặt nội dung, Sao lưu/khôi phục. GitHub Pages là trang công khai.

## Cấu hình và biến môi trường

`LOVE_CONFIG` trong `app.js`: `startDate` (mặc định `2026-01-01T00:00:00+07:00`), `boy`, `girl`, `defaultTheme`, `allowQuickOpen`, `texts`, `polaroids`, `coupons`, `milestones`, `music`. Dữ liệu lưu trong thiết bị ưu tiên cấu hình mặc định. Ảnh ở `img/`; nhạc có quyền sử dụng ở `music/`, chạy `node scripts/generate-playlist.mjs`. Mã DDMM trang trí không phải bảo mật.

## Cấu trúc thư mục

- `index.html`
- `app.js`
- `style.css`
- `img/`
- `music/`
- `scripts/`
- `ASSET-LICENSES.md`

## Kiểm thử

```sh
node scripts/check.mjs
```

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Sao sửa mà chưa thấy?** Kiểm tra dữ liệu cài đặt đã lưu, demo mode và cache. **Nhạc không phát?** Dùng HTTP thay `file://`, bấm phát; trình duyệt có thể chặn autoplay.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/DemNgayYeu/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/DemNgayYeu/blob/281e3f03d9c82e3c9087d76003e2c90f04677be7/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
