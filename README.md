# 💕 DemNgayYeu — Đếm ngày yêu

Website tĩnh dành cho các cặp đôi: đồng hồ đếm ngày bên nhau, nhật ký và những tiện ích lãng mạn. Không cần máy chủ, cơ sở dữ liệu, tài khoản hay API key. | A static love day counter and couple diary.

[Tiếng Việt](#-tiếng-việt) · [English](#-english) · [GitHub Pages](https://duongdvh.github.io/DemNgayYeu/) · [MIT License](LICENSE)

> **Tình trạng tài nguyên:** mã nguồn đã được làm lại dựa trên nội dung dự án gốc để loại bỏ dữ liệu cá nhân. Năm tệp MP3 gốc và favicon WebP chưa có trong repo do không lấy được tệp nhị phân. Hãy thêm chúng vào thư mục nhạc và thay biểu tượng nếu bạn có quyền phân phối. Giao diện hiện tại hoạt động khi không có nhạc.

<details open>
<summary>🇻🇳 Tiếng Việt — Hướng dẫn đầy đủ</summary>

## 🇻🇳 Tiếng Việt

### 1. Chức năng

- Đồng hồ đếm ngày, giờ, phút, giây kể từ ngày kỷ niệm; cột mốc được tính tự động.
- Hai hồ sơ mặc định **Bạn Nam** và **Bạn Nữ**, không dùng tên, ảnh, sinh nhật cá nhân thật.
- Bốn giao diện màu; màn hình mở khóa trang trí; thông điệp yêu thương và nút thả tim.
- Nhạc MP3: tự phát sau tương tác / mở khóa, lần lượt phát hết danh sách rồi lặp lại; chọn bài, chuyển bài, tạm dừng, âm lượng, tua, ngẫu nhiên, chọn file và thư mục từ máy.
- Vòng quay hẹn hò, lọ sao, ôm SOS, voucher, checklist, polaroid, thư tay và viên nang thời gian.
- Ba mini-game: bắt tim, lật hình, đo ăn ý; tải ảnh Story 9:16, chia sẻ đường dẫn.
- Dữ liệu tương tác được lưu trong `localStorage` trên từng trình duyệt, không đồng bộ qua mạng.
- Ngày kỷ niệm hằng năm được tính theo lịch Việt Nam. Với ngày bắt đầu 29/2, năm không nhuận dùng ngày 28/2.

Để chuyển thiết bị hoặc giữ một bản dự phòng, dùng **Sao lưu nhật ký** ở cuối trang. Tải tệp JSON trên trình duyệt cũ, rồi chọn tệp đó trên trình duyệt mới và xác nhận khôi phục. Khôi phục thay thế các thay đổi hiện có của nhật ký trên trình duyệt đích. Tệp chứa dữ liệu đã lưu, gồm ảnh tải lên từ máy, và có thể chứa đường dẫn đến ảnh bên ngoài. Tệp không chứa nhạc đã chọn, tài nguyên của website hay cấu hình trong `app.js`.

### 2. Cấu trúc

```text
DemNgayYeu/
├── index.html                  # Giao diện
├── style.css                   # CSS, theme và responsive
├── app.js                      # Cấu hình LOVE_CONFIG & xử lý
├── favicon.svg                 # Biểu tượng mặc định
├── img/                        # Ảnh tùy chỉnh
├── music/                      # Bài nhạc + playlist.json
├── scripts/
│   ├── generate-playlist.mjs    # Quét thư mục nhạc
│   └── check.mjs                # Kiểm tra cú pháp và ID giao diện
├── .github/workflows/pages.yml # Triển khai tự động
├── ASSET-LICENSES.md           # Bản quyền tài nguyên
├── LICENSE                    # MIT cho mã nguồn
└── README.md
```

### 3. Cách chạy trên máy tính

**Cách A — không cài gì:** mở trang repo, chọn **Code → Download ZIP**, giải nén. Mở `index.html` bằng Chrome, Edge, Firefox hoặc Safari. Hầu hết tính năng hoạt động trực tiếp; nếu playlist tự tạo không tải được vì cơ chế `file://`, dùng nút **Chọn MP3**/**Chọn thư mục** hoặc khai báo `music.files` trong `app.js`.

**Cách B — localhost (đề xuất):** cài [Node.js](https://nodejs.org/) và [Git](https://git-scm.com/) nếu chưa có. Trong PowerShell hoặc Terminal:

```bash
git clone https://github.com/duongdvh/DemNgayYeu.git
cd DemNgayYeu
node scripts/generate-playlist.mjs
node scripts/check.mjs
npx --yes http-server . -p 8080 -c-1
```

Mở `http://localhost:8080`. Nhấn `Ctrl+C` trong Terminal để tắt máy chủ. Lệnh `npx` cần Internet lần đầu để tải `http-server` từ npm.

Nếu đã cài Python 3, có thể chạy không cần npm:

```bash
python -m http.server 8080
```

Nếu mở trên điện thoại cùng Wi-Fi, chạy HTTP server trên máy tính, dùng IP LAN của máy thay localhost. Chỉ mở cổng trong mạng bạn tin cậy.

### 4. Sửa thông tin của cặp đôi trong app.js

Mở thư mục bằng VS Code hoặc trình soạn thảo văn bản. Ở đầu `app.js`, tìm `const LOVE_CONFIG` và sửa các trường, không cần chỉnh logic bên dưới. Dữ liệu mặc định:

```js
startDate: '2026-01-01T00:00:00+07:00',
passcode: '0101',
allowQuickOpen: true,
defaultTheme: 'dreamy',
```

| Trường | Công dụng |
| --- | --- |
| `title` | Tên website |
| `startDate` | Ngày giờ yêu; `+07:00` là múi giờ Việt Nam |
| `passcode`, `allowQuickOpen` | Mật mã mở khóa trang trí / nút mở nhanh |
| `boy`, `girl` | Tên, ảnh, emoji, sinh nhật, cung hoàng đạo, sở thích, câu nói |
| `texts` | Tiêu đề, lời chào, chân trang |
| `loveQuotes`, `wishStars` | Trích dẫn, điều ước |
| `coupons`, `bucketList`, `wheelOptions` | Voucher, kế hoạch, vòng quay |
| `polaroids`, `letters`, `milestones` | Kỷ niệm, thư tay và cột mốc |
| `quiz` | Câu hỏi mini-game |
| `music` | File nhạc, tự phát, lặp, ngẫu nhiên, âm lượng |

Ví dụ chỉnh tên và ảnh: đổi `boy.name`, `girl.name`; thêm ảnh vào `img/` và sửa `boy.avatar` thành `'img/ban-nam.jpg'`, `girl.avatar` thành `'img/ban-nu.jpg'`. Nếu bỏ trống, web hiển thị emoji. Dùng `{{boy}}`, `{{girl}}`, `{{date}}` trong câu chữ để tên và ngày được cập nhật tự động. Đặt `days` trong thư hoặc cột mốc tính từ ngày bắt đầu.

> Mật mã này chỉ là hiệu ứng giao diện, ai xem mã nguồn đều đọc được. Không nhập mật khẩu thật, token, ảnh riêng tư hoặc thông tin nhạy cảm vào repository public.

Nếu bạn đổi cấu hình mà trình duyệt vẫn hiện danh sách cũ, mở DevTools → Application / Storage → Local Storage → xóa **chỉ** các khóa bắt đầu bằng `demngayyeu:`; thao tác này xóa các chỉnh sửa cục bộ, không xóa file GitHub.

### 5. Thêm nhạc

1. Chép toàn bộ tệp MP3 hợp lệ vào `music/` (gồm cả thư mục con nếu muốn). Ví dụ: `music/music (1).mp3` đến `music/music (5).mp3`.
2. Với máy tính: chạy `node scripts/generate-playlist.mjs`; script tạo `music/playlist.json` từ tất cả file audio, sắp xếp theo tên tự nhiên (1, 2, 3…).
3. Hoặc sửa thủ công `LOVE_CONFIG.music.files`:

```js
music: {
  autoplay: true, loop: true, shuffle: false, volume: 70,
  files: ['music (1).mp3', 'music (2).mp3', 'music (3).mp3', 'music (4).mp3', 'music (5).mp3']
},
```

Đảm bảo tên và phần mở rộng trùng khớp hoàn toàn (phân biệt hoa/thường trên GitHub Pages). Manifest tự tạo được ưu tiên nếu có bài; nếu manifest trống, web lấy danh sách từ cấu hình. Đặt `loop: false` để dừng khi hết danh sách tuần tự. Trình duyệt có thể chặn âm thanh trước tương tác đầu tiên: nhấn Mở khóa hoặc Phát. Nếu dùng nút chọn MP3 / thư mục, các bài chỉ phát trên thiết bị hiện tại, không upload lên GitHub. Thứ tự phát có thể đổi bằng cách đặt tiền tố `01-`, `02-` cho tên tệp.

### 6. Chỉnh trực tiếp trên GitHub (không cần PC)

1. Đăng nhập GitHub, mở [repository](https://github.com/duongdvh/DemNgayYeu) hoặc fork về tài khoản của bạn.
2. Chọn `app.js` → biểu tượng bút chì **Edit this file** (hoặc nhấn `.` để mở github.dev) → cập nhật `LOVE_CONFIG`.
3. Chọn **Commit changes**, viết mô tả rõ nội dung vừa sửa, commit lên `main` nếu là chủ repo hoặc gửi pull request.
4. Thêm ảnh / nhạc: vào `img/` hoặc `music/` → **Add file → Upload files**, chọn file → commit. Kiểm tra quyền phân phối trước khi đăng.
5. Nếu dùng workflow GitHub Pages, danh sách nhạc được tạo tự động khi triển khai. Nếu chọn triển khai từ nhánh, cập nhật `music/playlist.json` hoặc danh sách `music.files` thủ công.

### 7. Đưa website lên GitHub Pages

**Đề xuất: GitHub Actions** — tự quét thư mục nhạc mỗi lần push.

1. Vào **Settings → Pages**, mục **Build and deployment → Source** chọn **GitHub Actions**.
2. Vào **Actions** → workflow `Deploy DemNgayYeu to GitHub Pages` → **Run workflow** (hoặc push lên `main`).
3. Chờ hai job `build` và `deploy` thành công. Mở URL hiển thị tại Settings → Pages. Địa chỉ mặc định của repo này là `https://duongdvh.github.io/DemNgayYeu/`.

**Cách đơn giản:** chọn **Deploy from a branch → main → /(root) → Save**. Khi dùng cách này, manifest sẽ không được tự quét; cần commit `music/playlist.json` cùng nội dung nhạc hoặc dùng `music.files` trong `app.js`.

**Đẩy thay đổi từ máy tính:**

```bash
git add .
git commit -m "Customize love diary"
git push origin main
```

Với bản fork, `origin` sẽ trỏ tới repo fork. Thay đổi GitHub Pages có thể cần vài phút; tải lại trang hoặc dùng Ctrl+F5. Tất cả liên kết nội bộ đều tương đối nên website chạy đúng dưới đường dẫn `/DemNgayYeu/`.

### 8. Khắc phục lỗi thường gặp

| Lỗi | Cách khắc phục |
| --- | --- |
| Không phát nhạc | Mở khóa rồi nhấn Phát; kiểm tra file có tồn tại, định dạng và tên. |
| Nhạc mới không xuất hiện | Tạo lại manifest hoặc chờ workflow chạy; nếu deploy từ branch thì cần cập nhật playlist thủ công. |
| Ảnh không hiện | Kiểm tra URL, tên file và đuôi ảnh; dùng đường dẫn `img/ten-anh.jpg`. |
| Ngày không đúng | Kiểm tra chuỗi ISO `startDate` và múi giờ; ngày trong tương lai hiển thị 0. |
| GitHub Pages 404 | Kiểm tra Source, nhánh và Actions; `index.html` phải ở thư mục gốc. |
| Đổi tên mà vẫn hiện dữ liệu checklist cũ | Xóa các khóa localStorage của DemNgayYeu sau khi sao lưu dữ liệu cần giữ. |

### 9. Giấy phép & quyền riêng tư

Mã nguồn được phát hành theo **MIT**; giữ lại thông báo bản quyền và giấy phép khi sao chép. Nội dung nhạc, ảnh và tư liệu bên thứ ba có quyền riêng độc lập; xem [ASSET-LICENSES.md](ASSET-LICENSES.md). GitHub Pages là website public: chỉ chia sẻ dữ liệu đã đồng ý công khai. Dữ liệu tương tác ở trình duyệt có thể mất khi xóa cookies/site data hoặc chuyển thiết bị.

</details>

<details>
<summary>🇬🇧 English — Complete guide</summary>

## 🇬🇧 English

### Features

Live day, hour, minute and second counter; automatically calculated milestones; configurable couple profiles; four themes; decorative lock screen; sequential looping audio player with seeking, shuffle, volume, multi-file/folder import; date wheel, wish jar, hug, coupons, bucket list, memory photos, letters, milestone capsules, three mini-games and downloadable story images. No backend or API keys. Interactive changes are kept in the current browser's local storage.

The anniversary countdown follows the Vietnam calendar. For a February 29 start, it uses February 28 in non-leap years. Use **Sao lưu nhật ký** at the bottom of the site to export locally saved changes as JSON and restore them in another browser. Restoring replaces the destination browser’s saved diary data. The backup does not include music or site configuration.

### Run locally

Download the repository using **Code → Download ZIP**, extract and open `index.html` in a current browser. If the browser blocks fetching a local playlist JSON from `file://`, use the local audio picker or configure filenames in `app.js`.

For a proper local HTTP server, install Node.js and Git, then:

```bash
git clone https://github.com/duongdvh/DemNgayYeu.git
cd DemNgayYeu
node scripts/generate-playlist.mjs
node scripts/check.mjs
npx --yes http-server . -p 8080 -c-1
```

Open `http://localhost:8080`. Alternatively run `python -m http.server 8080` if Python 3 is installed. Press Ctrl+C to stop the server.

### Customize the website

Edit the `LOVE_CONFIG` object at the top of `app.js`. Set `startDate` (ISO datetime with explicit timezone), `passcode`, `allowQuickOpen`, `defaultTheme`, `title`, `boy`, `girl`, `texts`, `loveQuotes`, `wishStars`, `coupons`, `bucketList`, `wheelOptions`, `polaroids`, `letters`, `milestones`, `quiz` and `music`. All personal configuration is centralized here. The default relationship start date is January 1, 2026, Vietnam time, with generic profile names. Default decorative passcode is `0101`. Put avatars in `img/` and use relative paths such as `img/partner.jpg`. Template placeholders `{{boy}}`, `{{girl}}` and `{{date}}` resolve from configuration.

The passcode is not access control; all static HTML, JS and assets on a public site are visible. Never put real passwords, tokens or confidential details in the project. Local edits such as checklists and photos are stored on the current device. To reset local changes, remove only `demngayyeu:` keys in the browser's local storage (back up important data first).

### Music

Place authorized MP3/audio files anywhere inside `music/`. Run `node scripts/generate-playlist.mjs` to build a naturally sorted manifest; or manually configure `LOVE_CONFIG.music.files`. Add file names matching case and extensions. With `autoplay: true`, `loop: true`, and `shuffle: false`, tracks play in order, then restart at the first track. Modern browsers may require a user gesture; unlock the website or press Play. If audio files are not available, select local audio files or an entire folder from the UI: they are never uploaded. No original audio files are supplied in this initial repository; see [music/README.md](music/README.md).

### GitHub-only editing and deployment

Fork this public repository, then open `app.js` and use **Edit this file** to edit the configuration. Commit changes. Upload authorized photos in `img/` and audio in `music/` using **Add file → Upload files**. With GitHub Actions, the manifest is created automatically for each deployment. When using deploy-from-branch, update `music/playlist.json` yourself or set `music.files` in `app.js`.

Enable **Settings → Pages → Source → GitHub Actions** and then run the included `Deploy DemNgayYeu to GitHub Pages` workflow. After a successful build/deploy, open the URL shown in Pages. Alternatively use **Deploy from a branch → main → /(root)**; no automatic audio discovery in branch mode. Push future changes using `git add .`, `git commit -m "Customize diary"`, `git push origin main`.

Troubleshooting: for 404, confirm Pages source and `index.html`; for blocked playback, interact with the Play button and check audio paths; for stale settings, refresh or reset local data; for missing images, validate case-sensitive paths. See [GitHub Pages documentation](https://docs.github.com/en/pages) for more.

### License

MIT for source code and repository documentation. Audio and photos require their own rights and attribution, independent of the code license. See [ASSET-LICENSES.md](ASSET-LICENSES.md). The project is public; publish only information you are authorized to share.

</details>
