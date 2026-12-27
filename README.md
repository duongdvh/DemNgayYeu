# 💕 Đếm Ngày Yêu

Nhật ký cặp đôi bằng tiếng Việt. Đếm thời gian bên nhau, lưu ảnh kỷ niệm và tìm một câu hỏi hoặc ý tưởng hẹn hò khi hai đứa chưa biết làm gì.

**[Mở nhật ký](https://duongdvh.github.io/DemNgayYeu/)** · **[Thử web mẫu](https://duongdvh.github.io/DemNgayYeu/?demo=1#today)**

![Web mẫu Đếm Ngày Yêu với bộ đếm và mục Chuyện hôm nay](img/web-mau.webp)

## Thử web mẫu

Bản mẫu mở sẵn với hai nhãn Người 1 và Người 2. Hãy chọn tâm trạng, đọc câu hỏi trong ngày, đổi ý tưởng hẹn hò rồi bấm **Lưu kế hoạch**. Ý tưởng xuất hiện trong **Kế hoạch cùng nhau** và có thể đánh dấu hoàn thành.

Bản mẫu dùng chung giao diện với nhật ký. Thay đổi trong bản mẫu chỉ tồn tại đến khi tải lại trang và dữ liệu nhật ký của bạn được giữ riêng. Bạn cũng có thể mở `http://localhost:8080/?demo=1#today` khi chạy trên máy.

## Tính năng

| Mục | Bạn có thể làm gì |
| --- | --- |
| Chuyện hôm nay | Chọn tâm trạng bằng emoji, đọc câu hỏi đổi theo ngày Việt Nam và lưu ý tưởng hẹn hò vào kế hoạch. |
| Thời gian bên nhau | Xem số ngày, giờ, phút, giây và tiến độ đến các cột mốc. Ngày kỷ niệm hằng năm theo giờ Việt Nam. Nếu bắt đầu ngày 29/2, năm không nhuận dùng 28/2. |
| Ảnh đại diện | Bấm **Đổi ảnh** của Người 1 hoặc Người 2 rồi chọn JPG, PNG, WebP hoặc GIF tối đa 12 MB. Ảnh được thu nhỏ, lưu trên trình duyệt và có thể đổi về hình minh họa mặc định. |
| Nhật ký | Thêm, sửa hoặc xóa ảnh kỷ niệm. Hai ảnh minh họa có giấy phép CC0 được hiển thị riêng bên dưới. Ảnh có thể dùng đường dẫn hoặc tệp PNG, JPEG, WebP, GIF tối đa 700 KB mỗi ảnh. |
| Hoạt động cặp đôi | Dùng vòng quay ăn gì, đi đâu, lọ sao, ôm SOS, voucher, checklist, thư tay và viên nang thời gian. |
| Trò chơi và chia sẻ | Chơi bắt tim, lật hình, đo ăn ý, tải ảnh Story PNG 9:16 hoặc sao chép liên kết. Nút thả tim có hiệu ứng nhẹ và tôn trọng cài đặt giảm chuyển động. |
| Nhạc và giao diện | Chọn một trong bốn bảng màu Pastel, Xanh biển, Đêm và Hoàng hôn. Phát nhạc từ danh sách dự án hoặc chọn tệp âm thanh trên máy. |
| Sao lưu | Xuất và khôi phục JSON cho tên, ngày bắt đầu, ảnh đại diện, tâm trạng, kỷ niệm, kế hoạch, voucher, lượt tim, vòng quay, điểm bắt tim và giao diện. |

## Chạy trên máy

Cần Git để tải mã nguồn và Python 3 để mở máy chủ tĩnh.

```bash
git clone https://github.com/duongdvh/DemNgayYeu.git
cd DemNgayYeu
python -m http.server 8080
```

- Mở [nhật ký cục bộ](http://localhost:8080/) hoặc [web mẫu cục bộ](http://localhost:8080/?demo=1#today).
- Trên Windows, dùng `py -m http.server 8080` nếu lệnh `python` không có.
- Có thể dùng **Code → Download ZIP**, giải nén rồi mở `index.html`. Một số trình duyệt chặn tải danh sách nhạc từ `file://`. Máy chủ cục bộ cho hành vi nhất quán hơn.

## Tùy chỉnh nhật ký

Bấm **Chỉnh tên và ngày bắt đầu** trên trang để lưu thông tin trên trình duyệt. Ngày được tính từ 00:00 theo giờ Việt Nam. Thông tin này được đưa vào bản sao lưu JSON.


Sửa `LOVE_CONFIG` ở đầu [app.js](app.js). Nhật ký và bản mẫu hiển thị **Người 1** và **Người 2**. Mật mã trang trí gồm ngày và tháng bắt đầu yêu theo định dạng DDMM. Ví dụ, ngày 14/02 dùng mã 1402. Mã tự thay đổi khi bạn đổi ngày bắt đầu trên cùng trình duyệt. Nút mở nhanh đang bật.

| Trường | Nội dung |
| --- | --- |
| `title`, `startDate` | Tên web và thời điểm bắt đầu, ví dụ `2026-01-01T00:00:00+07:00`. |
| `boy`, `girl` | Nhãn hiển thị của hai người. |
| `defaultTheme` | `dreamy` (Pastel), `skyblue` (Xanh biển), `galaxy` (Đêm) hoặc `sunset` (Hoàng hôn). |
| `allowQuickOpen` | Bật hoặc tắt nút mở nhanh của màn hình chào. Mật mã được lấy từ ngày bắt đầu. |
| `texts`, `loveQuotes`, `wishStars` | Lời chào, lời nhắn và điều ước. Có thể chèn `{{boy}}`, `{{girl}}` và `{{date}}`. |
| `coupons`, `bucketList`, `wheelOptions` | Voucher, kế hoạch ban đầu và lựa chọn của vòng quay. |
| `polaroids`, `letters`, `milestones`, `quiz` | Ảnh mẫu, thư, cột mốc và câu hỏi trò chơi. |
| `music` | Danh sách tệp, âm lượng, tự phát, lặp và phát ngẫu nhiên. |

Đưa ảnh công khai vào `img/` rồi dùng đường dẫn tương đối, ví dụ `img/anh-ky-niem.jpg`. Câu hỏi trong ngày và gợi ý hẹn hò nằm trong `dailyQuestions` và `dateIdeas` của `app.js`. Một số danh sách có thể ưu tiên những thay đổi đã lưu trên trình duyệt.

### Nhạc

Dùng **Chọn MP3** hoặc **Chọn thư mục** nếu chỉ muốn nghe nhạc trên thiết bị hiện tại. Tệp do bạn chọn không được tải lên. Khi thêm hoặc thay đổi tệp bạn có quyền phân phối trong `music/`, hãy tạo lại danh sách nhạc:

```bash
node scripts/generate-playlist.mjs
```

Danh sách tự tạo nằm ở `music/playlist.json`. Có thể dùng `LOVE_CONFIG.music.files` khi danh sách tự tạo trống hoặc không tải được. Nếu trình duyệt chặn tự phát, bấm **Phát**.

### Sao lưu, khôi phục và quyền riêng tư

- Ở cuối nhật ký, chọn **Tải bản sao lưu**. Chuyển sang trình duyệt mới, mở **Chọn bản sao lưu** và xác nhận.
- Khôi phục thay thế dữ liệu cục bộ hiện tại. Bản sao lưu có thể chứa ảnh hoặc đường dẫn ảnh nên hãy lưu riêng, tránh đưa lên repo công khai. Ảnh đại diện và thông tin hai người được đưa vào bản sao lưu. Nhạc đã chọn, tệp ảnh của dự án và cấu hình trong `app.js` không được xuất.
- Nhật ký lưu thay đổi bằng `localStorage` theo địa chỉ trang web và trình duyệt. Dữ liệu không tự đồng bộ giữa hai thiết bị.
- Màn hình mật mã chỉ để trang trí. Trang GitHub Pages công khai, nên mọi người có thể đọc cấu hình và tài nguyên đã được đưa lên repo.

### Những vấn đề thường gặp

| Hiện tượng | Cách xử lý |
| --- | --- |
| Tên hoặc ảnh chưa hiện trên thiết bị khác | Dữ liệu lưu theo trình duyệt. Xuất bản sao lưu trên thiết bị cũ và khôi phục trên thiết bị mới. |
| Khôi phục bản sao lưu cũ | Bản sao lưu phiên bản 1 vẫn hoạt động và giữ tên, ngày bắt đầu, ảnh đại diện hiện có. |
| Tệp khôi phục không hợp lệ hoặc quá lớn | Chọn đúng tệp JSON của Đếm Ngày Yêu, dung lượng tối đa 16 MB. |
| Không lưu được dữ liệu | Kiểm tra quyền lưu trữ và dung lượng trình duyệt. Sao lưu dữ liệu hiện có trước khi dọn bộ nhớ. |
| Website chưa hiện bản mới | Tải lại trang. Trên máy tính có thể dùng Ctrl+F5. |

### Cập nhật

- Bản cập nhật này bổ sung tên, ngày bắt đầu và ảnh đại diện vào bản sao lưu. Bản sao lưu cũ vẫn tương thích.
- Các nút sao lưu dễ thao tác hơn trên màn hình nhỏ.

### Hiệu ứng giao diện

Màn hình mở khóa có các biểu tượng chuyển động nhẹ. Khi dùng chuột, một trái tim đi theo con trỏ và để lại vệt tim nhỏ. Các thẻ nhấc nhẹ khi di chuột, còn màn hình mở khóa và bộ đếm có chuyển động trang trí. Hiệu ứng được tắt khi thiết bị yêu cầu giảm chuyển động. Mã DDMM chỉ là hiệu ứng trang trí và được lưu theo ngày bắt đầu trên từng trình duyệt.

## Kiểm tra và triển khai

```bash
node scripts/check.mjs
```

Lệnh trên kiểm tra cú pháp JavaScript, ID HTML, tham chiếu phần tử và danh sách nhạc. Sau khi đổi giao diện hoặc tính năng, mở cả nhật ký và chế độ mẫu ở kích thước điện thoại để kiểm tra thao tác.

Repo có [workflow GitHub Pages](.github/workflows/pages.yml). Trong **Settings → Pages → Build and deployment**, chọn **GitHub Actions** để workflow tạo danh sách nhạc, kiểm tra mã và triển khai khi cập nhật `main`. Nếu dùng **Deploy from a branch**, chọn `main` và thư mục gốc, rồi commit `music/playlist.json` khi thay đổi nhạc.

| Tệp hoặc thư mục | Vai trò |
| --- | --- |
| `index.html`, `style.css`, `app.js` | Giao diện, bố cục và logic nhật ký. |
| `img/` | Ảnh dùng trong dự án và ảnh chụp web mẫu. |
| `music/` | Danh sách phát và các tệp âm thanh được phép phân phối. |
| `scripts/` | Tạo danh sách nhạc và kiểm tra mã. |

## English quick start

A Vietnamese static couple diary with a live counter, annual anniversaries, a daily mood check-in, conversation prompts, and date ideas you can save to a checklist.

[Try the demo](https://duongdvh.github.io/DemNgayYeu/?demo=1#today) with the labels Người 1 and Người 2. Demo changes are cleared on reload. For local use, run `python -m http.server 8080` and open `http://localhost:8080/`. Customize the site in `LOVE_CONFIG` in [app.js](app.js). The diary uses local browser storage with JSON backup and restore.

## Tác giả

[@hackato-duongdvh](https://github.com/hackato-duongdvh)

## Giấy phép

Mã nguồn dùng giấy phép [MIT](LICENSE). Xem [ASSET-LICENSES.md](ASSET-LICENSES.md) để biết nguồn ảnh minh họa và giấy phép tài nguyên.
