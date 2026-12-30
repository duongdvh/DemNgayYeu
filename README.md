<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# 💕 Đếm Ngày Yêu
<p align="center"><strong>Nhật ký cặp đôi với bộ đếm thời gian, ảnh và kế hoạch hẹn hò.</strong></p>

<p align="center">[Xem website](https://duongdvh.github.io/DemNgayYeu/?demo=1#today) · [GitHub](https://github.com/duongdvh/DemNgayYeu)</p>

<p align="center"><img src="img/web-mau.webp" width="880" alt="Đếm Ngày Yêu"></p>

<p align="center"><sub>Ảnh web mẫu có sẵn trong repository.</sub></p>

| Điểm nổi bật | Nội dung |
|---|---|
| 01 | Bộ đếm và cột mốc |
| 02 | Nhật ký và ảnh |
| 03 | Sao lưu dữ liệu |

---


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
| Cài đặt nội dung | Sửa lời nhắn, kế hoạch và cột mốc ngay trên trang; xem trước và đưa riêng từng mục về giá trị mặc định trước khi lưu. |
| Sao lưu | Chọn nhóm dữ liệu để xuất hoặc khôi phục JSON; nhóm không chọn được giữ nguyên. Tương thích bản sao lưu phiên bản 1 và 2. |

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

Để chỉnh lời nhắn, kế hoạch hoặc cột mốc mà không sửa mã, kéo xuống **Cài đặt nội dung → Mở cài đặt nội dung**. Nhập mỗi mục trên một dòng; cột mốc theo mẫu `100 | 100 ngày | 🌱`. Xem phần **Xem trước**, rồi bấm **Lưu thay đổi**. Nút **Khôi phục mục này về mặc định** chỉ thay nội dung của mục đó trong bản nháp; cần bấm Lưu để áp dụng. Đóng hộp thoại sẽ bỏ các thay đổi chưa lưu. Kế hoạch giữ trạng thái hoàn thành khi nội dung trùng với mục trước đó. Cài đặt được lưu trong trình duyệt, không thay đổi mã GitHub và không hiện trong chế độ demo.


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

### Bản đồ chỉnh sửa nhanh

> Các số dòng bên dưới được đối chiếu với phiên bản hiện tại và có thể thay đổi khi dự án cập nhật. Cách tìm theo tên biến ổn định hơn số dòng. Bảng này mô tả **giá trị mặc định của dự án**, không tự thay thế dữ liệu đã lưu trên máy người dùng.

**Cách tìm nhanh:** mở [app.js](app.js) trên GitHub, dùng tìm kiếm trong trang (`Ctrl+F` trên Windows/Linux, `⌘+F` trên macOS) và tìm đúng tên trong cột bên dưới. Trên điện thoại, dùng **Tìm trong trang / Find in page** trong menu trình duyệt. Trong VS Code, mở tệp rồi dùng `Ctrl+F`; `Ctrl+G` (`⌃G` trên macOS) giúp đi đến số dòng. Trong trang xem mã GitHub, bấm số dòng để tạo liên kết đến dòng đó.

| Muốn thay đổi | Tệp và chỗ tìm nhanh | Gợi ý chỉnh |
| --- | --- | --- |
| Tên web, ngày yêu, tên hai người | [`app.js` dòng 6–12](app.js#L6-L12): `title:`, `startDate:`, `boy:`, `girl:` | Đổi chữ trong dấu nháy; giữ cấu trúc và dấu phẩy. |
| Nút mở nhanh, màu mặc định | [`app.js` dòng 9–10](app.js#L9-L10): `allowQuickOpen:`, `defaultTheme:` | Đặt `true` / `false`; chọn một trong bốn mã màu ở bảng trên. |
| Lời chào, chân trang | [`app.js` dòng 13–17](app.js#L13-L17): `texts:` | Sửa các chuỗi `lockLabel`, `lockHint`, `heroLabel`, `wishHint`, `hugHint`, `footer`. |
| Nhạc tự phát, lặp, danh sách | [`app.js` dòng 18–20](app.js#L18-L20): `music:` | Chỉnh `autoplay`, `loop`, `shuffle`, `volume`, `files`; xem mục Nhạc bên dưới. |
| Lời nhắn và sao điều ước | [`app.js` dòng 21–22](app.js#L21-L22): `loveQuotes:`, `wishStars:` | Thêm hoặc sửa các câu trong mảng, cách nhau bằng dấu phẩy. |
| Voucher, kế hoạch, vòng quay | [`app.js` dòng 23–30](app.js#L23-L30): `coupons:`, `bucketList:`, `wheelOptions:` | Đặt `id` voucher khác nhau; danh sách vòng quay gồm `food` và `place`. |
| Ảnh kỷ niệm mặc định | [`app.js` dòng 31–34](app.js#L31-L34): `polaroids:` | Sửa `caption`, `date`, `img`, `emoji`; đặt ảnh công khai trong `img/`. |
| Thư, cột mốc, trò chơi | [`app.js` dòng 35–41](app.js#L35-L41): `letters:`, `milestones:`, `quiz:` | `days` là số ngày kể từ ngày bắt đầu; `body` là nội dung thư. |
| Câu hỏi và gợi ý hẹn hò hôm nay | [`app.js`](app.js): tìm `dailyQuestions`, `dateIdeas` | Sửa hoặc thêm câu trong từng mảng. Hai mục này nằm **ngoài** `LOVE_CONFIG`. |
| Ảnh đại diện minh họa mặc định | [`index.html` dòng 44–49](index.html#L44-L49): `data-avatar="boy"`, `data-avatar="girl"` | Đổi `src` của thẻ `img` tương ứng. Ảnh do người dùng đổi trên trang được lưu riêng trong trình duyệt. |
| Màu, khoảng cách, hiệu ứng | [`style.css`](style.css): tìm `:root`, `[data-theme=skyblue]`, `prefers-reduced-motion` | Điều chỉnh biến màu hoặc quy tắc CSS. Sau khi sửa, kiểm tra cả bốn theme và điện thoại. |
| Cấu trúc, tiêu đề cố định và vị trí nút | [`index.html`](index.html): tìm `id="today"`, `id="music"`, `id="games"` | Sửa HTML tương ứng; không tự ý xóa hoặc đổi `id` vì JavaScript đang sử dụng. |

**Lưu ý khi sửa mã:** giữ dấu nháy, dấu phẩy giữa các mục và cặp ngoặc `[]` / `{}`. Trong chuỗi dùng dấu nháy đơn, dấu nháy đơn bên trong cần viết `\\'`. Với thư, dùng `\\n` để xuống dòng. Sửa từng mục, lưu rồi kiểm tra trước khi sửa tiếp.

### Ví dụ chỉnh nhanh trong app.js

Các đoạn sau là **ví dụ thay thế các dòng tương ứng**, không phải nội dung cần dán nguyên vào cuối tệp.

**1. Tên, ngày bắt đầu, theme và mở nhanh** — tìm `const LOVE_CONFIG`:

```js
title: 'Nhật ký của chúng mình',
startDate: '2026-01-01T00:00:00+07:00',
allowQuickOpen: true,
defaultTheme: 'dreamy',
boy: { name: 'Bạn Nam' },
girl: { name: 'Bạn Nữ' },
```

Thay ngày giờ theo định dạng `YYYY-MM-DDTHH:mm:ss+07:00`. Ngày hiển thị và mật mã DDMM theo giờ Việt Nam. Khi đã từng bấm **Chỉnh tên và ngày bắt đầu** trên thiết bị, dữ liệu lưu trên thiết bị sẽ được ưu tiên hơn các dòng mặc định này. Chế độ `?demo=1` có ngày mẫu riêng và không dùng để kiểm tra ngày mặc định vừa sửa.

**2. Lời nhắn và danh sách** — tìm `loveQuotes:` hoặc `wishStars:`:

```js
loveQuotes: [
  'Cảm ơn {{girl}} đã luôn bên {{boy}}. 💕',
  'Mỗi ngày bên nhau là một kỷ niệm.',
],
```

Các mẫu `{{boy}}`, `{{girl}}`, `{{date}}` được thay bằng tên và ngày hiện tại ở những phần sử dụng bộ thay thế văn bản. Để thêm kế hoạch mặc định, tìm `bucketList:` và thêm một chuỗi vào mảng. Để sửa vòng quay, tìm `wheelOptions:` và sửa mảng `food` hoặc `place`.

**3. Ảnh kỷ niệm** — đặt tệp vào `img/`, rồi sửa một mục trong `polaroids:`:

```js
{ caption: 'Ngày đi biển', date: '01/01/2026', img: 'img/di-bien.jpg', emoji: '🌊' },
```

Tên đường dẫn phân biệt chữ hoa/chữ thường trên GitHub Pages. Ảnh riêng tư không nên đưa vào repo public; có thể thêm ảnh trên chính trang và lưu cục bộ thay thế. Ảnh đại diện mặc định là phần riêng trong `index.html`; không có trường `boy.avatar` hoặc `girl.avatar` trong cấu hình hiện tại.

**4. Thư và cột mốc** — tìm `letters:` và `milestones:`:

```js
// Một mục thư mới trong mảng letters:
{ icon: '💌', title: 'Gửi người thương', days: 30, body: 'Chúc mừng 30 ngày!\\n\\nCảm ơn vì đã bên nhau.' },

// Một mục mới trong mảng milestones:
{ days: 30, icon: '🌷', title: '30 ngày' },
```

Các mục này phải được đặt **bên trong** mảng tương ứng. Thư có `days: 30` mở theo mốc 30 ngày đã tính; ví dụ này không tự thêm cơ chế bảo mật.

**5. Nhạc** — tìm `music:` và thay đúng một thuộc tính cấu hình:

```js
music: {
  autoplay: true,
  loop: true,
  shuffle: false,
  volume: 70,
  files: ['bai-01.mp3', 'bai-02.mp3'],
},
```

Ví dụ trên tương ứng với `music/bai-01.mp3` và `music/bai-02.mp3`. Một `music/playlist.json` **có danh sách không rỗng** được ưu tiên hơn `files`; workflow GitHub Actions tạo danh sách này khi triển khai. Xem mục Nhạc để cập nhật đúng cách. Trình duyệt có thể yêu cầu người dùng chạm **Phát** trước khi có âm thanh.

### Cập nhật trực tiếp trên GitHub bằng điện thoại hoặc máy tính

1. Mở [app.js](app.js), tìm mục cần đổi theo bảng; bấm biểu tượng **bút chì / Edit this file**. Đăng nhập GitHub nếu cần. Với ảnh mặc định, sửa `index.html`; với màu và hiệu ứng, sửa `style.css`.
2. Sửa nội dung, kiểm tra lại dấu nháy và dấu phẩy. Bấm **Commit changes…**, ghi mô tả ngắn rồi xác nhận commit vào `main` nếu bạn có quyền.
3. Để thêm ảnh/nhạc, mở thư mục `img/` hoặc `music/` → **Add file → Upload files** → chọn tệp → commit. Chỉ tải lên nội dung bạn được phép công khai.
4. Vào tab **Actions**, chờ workflow **Deploy DemNgayYeu to GitHub Pages** hoàn thành; sau đó mở lại website. Nếu giao diện GitHub trên điện thoại ẩn biểu tượng sửa, mở menu trình duyệt và chọn **Trang web cho máy tính / Desktop site**.

Nếu làm trên máy tính, chạy `node scripts/check.mjs` sau khi sửa. Lệnh cần Node.js; bước chạy website bằng Python ở phần trên không bắt buộc cài Node.js.

### Vì sao đã sửa mà chưa thấy thay đổi?

- **Tên, ngày, ảnh đại diện hoặc theme:** dữ liệu được chỉnh trên trang trước đó được lưu theo trình duyệt và có thể ưu tiên hơn mặc định trong mã. Có thể dùng nút chỉnh trực tiếp trên website hoặc thử cửa sổ riêng tư / trình duyệt khác.
- **Kế hoạch, voucher, ảnh kỷ niệm, vòng quay:** những mục đã thao tác có thể đã có bản lưu cục bộ, nên thay đổi giá trị mặc định không tự ghi đè bản đó. Sao lưu trước khi xóa dữ liệu trang. Xóa dữ liệu trang sẽ ảnh hưởng các mục đã lưu tại địa chỉ đó.
- **Bản demo:** `?demo=1` sử dụng dữ liệu mẫu, bao gồm ngày riêng, và xóa thay đổi khi tải lại. Thử đường dẫn không có `?demo=1` để xem nhật ký thông thường.
- **Ảnh hoặc nhạc không hiện:** kiểm tra đường dẫn tương đối, tên tệp và chữ hoa/chữ thường. Nhạc trong manifest không rỗng sẽ được ưu tiên hơn mảng `files`.
- **Trang chưa cập nhật:** kiểm tra job Pages trong Actions đã thành công; tải lại hoặc xóa cache sau khi sao lưu dữ liệu cần thiết. Nếu có lỗi cú pháp, kiểm tra dấu nháy, dấu phẩy và chạy `node scripts/check.mjs`.

### Tạo website riêng trực tiếp trên GitHub

Các hình dưới đây là **sơ đồ minh họa thao tác**, không phải ảnh chụp màn hình GitHub. Tên và vị trí nút có thể thay đổi giữa điện thoại và máy tính. Bạn cần có tài khoản GitHub và đăng nhập; trên điện thoại có thể bật **Trang web cho máy tính** nếu không thấy nút.

**Bước 1 — Tạo bản sao về tài khoản của bạn**

```mermaid
flowchart LR
  A["Mở repo DemNgayYeu"] --> B["Bấm Fork"] --> C["Chọn tài khoản và Create fork"]
```

Mở [repo gốc](https://github.com/duongdvh/DemNgayYeu), bấm **Fork**, chọn tài khoản của bạn và xác nhận **Create fork**. Nếu đã có bản fork, mở bản đó thay vì tạo thêm. Địa chỉ repo của bạn sẽ có dạng `https://github.com/TEN-BAN/DemNgayYeu`.

**Bước 2 — Chỉnh tên và ngày mặc định**

```mermaid
flowchart LR
  A["Mở app.js trong bản fork"] --> B["Edit this file"] --> C["Sửa LOVE_CONFIG"] --> D["Commit changes"]
```

Trong repo của bạn, chọn `app.js` → biểu tượng bút chì **Edit this file** → tìm `LOVE_CONFIG` và sửa theo ví dụ ở trên → **Commit changes…**. Các thông tin đưa vào repo public sẽ được mọi người xem được. Bạn cũng có thể giữ giá trị mẫu và chỉnh trên trình duyệt sau khi web chạy.

**Bước 3 — Thêm ảnh hoặc nhạc nếu muốn**

```mermaid
flowchart LR
  A["Mở thư mục img hoặc music"] --> B["Add file / Upload files"] --> C["Chọn tệp"] --> D["Commit changes"]
```

Chỉ tải lên ảnh và nhạc được phép công khai. Nếu dùng Actions, danh sách nhạc được tạo khi triển khai; `files` chỉ dùng khi manifest rỗng hoặc không tải được. Đổi đường dẫn ảnh kỷ niệm trong `polaroids` của `app.js`.

**Bước 4 — Bật GitHub Pages**

```mermaid
flowchart LR
  A["Settings"] --> B["Pages"] --> C["Build and deployment"] --> D["Source: GitHub Actions"]
```

Trong **Settings → Pages**, ở **Build and deployment → Source** chọn **GitHub Actions**. Workflow có sẵn trong repo. Trên một số bản fork, bạn cần vào **Actions** và bật workflow trước. Sau đó chọn workflow **Deploy DemNgayYeu to GitHub Pages → Run workflow → main → Run workflow**, hoặc commit một thay đổi lên `main`.

**Bước 5 — Kiểm tra và mở website**

```mermaid
flowchart LR
  A["Actions: chờ build và deploy"] --> B{"Thành công?"} -->|"Có"| C["Mở URL trong Settings / Pages"]
  B -->|"Không"| D["Mở job lỗi và xem log"]
```

Vào **Actions** và chờ cả `build` lẫn `deploy` thành công. Mở địa chỉ trong **Settings → Pages**, thường có dạng `https://TEN-BAN.github.io/DemNgayYeu/`. Thay `TEN-BAN` bằng username của bạn. Nếu 404, kiểm tra nguồn Pages, workflow, tên repo, và chờ GitHub xuất bản; nếu job lỗi, mở job để đọc thông báo. Website public không phải nơi lưu bí mật.

### Nhạc

Dùng **Chọn MP3** hoặc **Chọn thư mục** nếu chỉ muốn nghe nhạc trên thiết bị hiện tại. Tệp do bạn chọn không được tải lên. Khi thêm hoặc thay đổi tệp bạn có quyền phân phối trong `music/`, hãy tạo lại danh sách nhạc:

```bash
node scripts/generate-playlist.mjs
```

Danh sách tự tạo nằm ở `music/playlist.json`. Có thể dùng `LOVE_CONFIG.music.files` khi danh sách tự tạo trống hoặc không tải được. Nếu trình duyệt chặn tự phát, bấm **Phát**.

### Sao lưu, khôi phục và quyền riêng tư

- Ở cuối nhật ký, chọn các nhóm muốn lưu rồi bấm **Tải bản sao lưu**. Để khôi phục, chọn nhóm muốn áp dụng, bấm **Chọn bản sao lưu**, đọc danh sách sẽ bị thay thế và xác nhận. Chỉ nhóm vừa chọn và có trong tệp được khôi phục; các nhóm khác giữ nguyên. Trong một nhóm được chọn, giá trị không có trong tệp sẽ trở về mặc định. Hãy xuất bản sao lưu hiện tại trước khi khôi phục.
- Bản sao lưu phiên bản 3 ghi nhóm đã chọn và có thể chứa ảnh hoặc đường dẫn ảnh nên hãy lưu riêng, tránh đưa lên repo công khai. Có thể nhập bản phiên bản 1 hoặc 2. Nhạc đã chọn, tệp ảnh của dự án và cấu hình gốc trong `app.js` không được xuất. Nhóm lời nhắn và cột mốc tùy chỉnh chỉ có khi dùng phiên bản 3.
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

- Bổ sung cài đặt nội dung, xem trước và khôi phục từng mục trong bản nháp.
- Sao lưu phiên bản 3 hỗ trợ chọn nhóm để xuất và khôi phục, tiếp tục đọc bản cũ.
- Workflow chạy thêm kiểm thử cấu hình, khôi phục, nội dung và danh sách nhạc.

### Hiệu ứng giao diện

Màn hình mở khóa có các biểu tượng chuyển động nhẹ. Khi dùng chuột, một trái tim đi theo con trỏ và để lại vệt tim nhỏ. Các thẻ nhấc nhẹ khi di chuột, còn màn hình mở khóa và bộ đếm có chuyển động trang trí. Hiệu ứng được tắt khi thiết bị yêu cầu giảm chuyển động. Mã DDMM chỉ là hiệu ứng trang trí và được lưu theo ngày bắt đầu trên từng trình duyệt.

## Kiểm tra và triển khai

```bash
node scripts/check.mjs
node scripts/test-customization.mjs
node scripts/test-settings-ui.mjs
node scripts/test-music.mjs
```

Các kiểm thử trên chạy bằng Node.js, kiểm tra cú pháp, ID, cấu hình, luồng chỉnh nội dung mô phỏng, sao lưu/khôi phục và danh sách nhạc mô phỏng. Chúng không thay thế kiểm thử trình duyệt hoặc điện thoại thật. Sau khi đổi giao diện hoặc tính năng, mở cả nhật ký và chế độ mẫu ở kích thước điện thoại để kiểm tra thao tác.

Repo có [workflow GitHub Pages](.github/workflows/pages.yml). Trong **Settings → Pages → Build and deployment**, chọn **GitHub Actions** để workflow tạo danh sách nhạc, kiểm tra mã và triển khai khi cập nhật `main`. Nếu dùng **Deploy from a branch**, chọn `main` và thư mục gốc, rồi commit `music/playlist.json` khi thay đổi nhạc.

| Tệp hoặc thư mục | Vai trò |
| --- | --- |
| `index.html`, `style.css`, `app.js` | Giao diện, bố cục và logic nhật ký. |
| `img/` | Ảnh dùng trong dự án và ảnh chụp web mẫu. |
| `music/` | Danh sách phát và các tệp âm thanh được phép phân phối. |
| `scripts/` | Tạo danh sách nhạc và kiểm tra mã. |

## Quy tắc đặt tên và commit

Các quy ước dưới đây được tổng hợp từ repo hiện tại và dùng cho thay đổi mới. Không đổi hàng loạt tên tệp, dữ liệu người dùng hoặc lịch sử cũ chỉ để khớp quy tắc.

### Quy tắc đặt tên

- Giữ nguyên tên điểm vào `index.html`, `app.js`, `style.css`, `README.md`, `ASSET-LICENSES.md`; thư mục ảnh là `img/`, nhạc là `music/`, kiểm thử là `scripts/`. `style.css` của repo này là tên số ít.
- Với tệp/thư mục mới, ưu tiên chữ thường và **kebab-case**, ví dụ `anh-ky-niem.webp`, `test-customization.mjs`. Các tệp nhạc đã có có thể chứa khoảng trắng hoặc ngoặc; không đổi tên nếu chưa cập nhật tham chiếu, manifest và giấy phép.
- Dùng **camelCase** cho biến và hàm JavaScript như `startDate`, `dailyQuestions`, `renderMilestones`; giữ các hằng số hiện có như `LOVE_CONFIG` theo **UPPER_SNAKE_CASE**.
- `id` HTML và class CSS mới dùng **kebab-case**, ví dụ `backup-panel`, `content-settings-form`; mỗi `id` phải duy nhất và khớp tham chiếu trong `app.js`.
- Nếu tạo nhánh cho thay đổi, dùng tên mô tả như `fix/backup-restore` hoặc `feat/diary-settings`. Đây là quy ước đề xuất cho nhánh mới; không đổi nhánh `main`.
- Tên tệp và đường dẫn trên GitHub Pages phân biệt chữ hoa/thường. Khi thật sự cần đổi tên tài nguyên, cập nhật mọi tham chiếu và kiểm tra nhạc/ảnh sau triển khai.

### Quy tắc commit khi sửa mã

Lịch sử hiện có cả thông điệp mô tả trực tiếp và một số tiền tố kiểu `feat:`; không phải mọi commit cũ đều theo cùng một chuẩn. **Quy tắc áp dụng cho commit mới từ đây:** viết tiêu đề ngắn bằng tiếng Anh, bắt đầu bằng động từ nguyên mẫu và mô tả thay đổi cụ thể, ví dụ:

```text
Add image conversion options
Fix mobile download button
Update contributor documentation
```

- Ưu tiên một thay đổi có liên quan cho mỗi commit; không dùng tiêu đề mơ hồ như `update`, `fix` hoặc `changes`. Có thể thêm phần mô tả bên dưới sau một dòng trống để giải thích lý do, ảnh hưởng và cách kiểm tra.
- Trước khi commit, kiểm tra `git status`, `git diff`, chạy các kiểm tra phù hợp và rà soát để không đưa mật khẩu, token, dữ liệu cá nhân hoặc tệp không cần thiết lên repo công khai.
- Chỉ commit những tệp thuộc phạm vi thay đổi. Nếu dùng mã hoặc tài nguyên từ bên ngoài, kiểm tra quyền sử dụng và điều kiện giấy phép, giữ thông báo bản quyền và cập nhật phần ghi nguồn khi cần.
- Không tự đổi tác giả, xóa ghi công hoặc viết lại lịch sử đã chia sẻ. Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin đó chính xác và được đồng ý; không tự nhận đồng tác giả.
- Trên GitHub, dùng **Commit changes…**, nhập tiêu đề theo quy tắc và chọn nhánh phù hợp. Trên máy tính, ví dụ:

```bash
git status
git diff
git add duong-dan/tep-da-sua
git diff --cached
git commit -m "Fix mobile download button"
git push origin ten-nhanh
```

Thay đường dẫn và tên nhánh bằng giá trị thực tế; `git diff --cached` hiển thị đúng phần đã chuẩn bị commit. Đối với thay đổi lớn, tạo nhánh và mở pull request để xem lại trước khi gộp; với repo cá nhân, có thể cập nhật `main` theo quy trình hiện tại.

## English quick start

A Vietnamese static couple diary with a live counter, annual anniversaries, a daily mood check-in, conversation prompts, and date ideas you can save to a checklist.

[Try the demo](https://duongdvh.github.io/DemNgayYeu/?demo=1#today) with the labels Người 1 and Người 2. Demo changes are cleared on reload. For local use, run `python -m http.server 8080` and open `http://localhost:8080/`. Customize the site in `LOVE_CONFIG` in [app.js](app.js). The diary uses local browser storage with JSON backup and restore.

### Naming and commit guidance

Keep established file names and public URLs unchanged. For new names, use descriptive lowercase kebab-case for files, folders, HTML IDs and CSS classes (for example `image-preview`), JavaScript `camelCase` for variables and functions, and `UPPER_SNAKE_CASE` for constants where appropriate. Check existing conventions and references before renaming anything.

For **new commits**, use a concise English imperative subject describing the change, such as `Add image conversion options`, `Fix mobile download button`, or `Update contributor documentation`. Existing history contains both plain subjects and occasional `feat:` prefixes; older commits are not rewritten. Review `git status`, `git diff` and `git diff --cached`, run relevant checks, keep each commit focused, and never commit secrets or private data. Respect third-party licenses and preserve attribution; add a `Co-authored-by` trailer only for a real consenting co-author.

## Tác giả

[@hackato-duongdvh](https://github.com/hackato-duongdvh)

## Giấy phép

Mã nguồn dùng giấy phép [MIT](LICENSE). Xem [ASSET-LICENSES.md](ASSET-LICENSES.md) để biết nguồn ảnh minh họa và giấy phép tài nguyên.
