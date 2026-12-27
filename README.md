# ?? DemNgayYeu � �?m ng�y y�u

Website t?nh d�nh cho c�c c?p ��i: �?ng h? �?m ng�y b�n nhau, nh?t k? v� nh?ng ti?n �ch l?ng m?n. Kh�ng c?n m�y ch?, c� s? d? li?u, t�i kho?n hay API key. | A static love day counter and couple diary.

[Ti?ng Vi?t](#-ti?ng-vi?t) � [English](#-english) � [GitHub Pages](https://duongdvh.github.io/DemNgayYeu/) � [MIT License](LICENSE)

> **T?nh tr?ng t�i nguy�n:** m? ngu?n �? ��?c l�m l?i d?a tr�n n?i dung d? �n g?c �? lo?i b? d? li?u c� nh�n. N�m t?p MP3 g?c v� favicon WebP ch�a c� trong repo do kh�ng l?y ��?c t?p nh? ph�n. H?y th�m ch�ng v�o th� m?c nh?c v� thay bi?u t�?ng n?u b?n c� quy?n ph�n ph?i. Giao di?n hi?n t?i ho?t �?ng khi kh�ng c� nh?c.

<details open>
<summary>???? Ti?ng Vi?t � H�?ng d?n �?y �?</summary>

## ???? Ti?ng Vi?t

### 1. Ch?c n�ng

- �?ng h? �?m ng�y, gi?, ph�t, gi�y k? t? ng�y k? ni?m; c?t m?c ��?c t�nh t? �?ng.
- Hai h? s� m?c �?nh **B?n Nam** v� **B?n N?**, kh�ng d�ng t�n, ?nh, sinh nh?t c� nh�n th?t.
- B?n giao di?n m�u; m�n h?nh m? kh�a trang tr�; th�ng �i?p y�u th��ng v� n�t th? tim.
- Nh?c MP3: t? ph�t sau t��ng t�c / m? kh�a, l?n l�?t ph�t h?t danh s�ch r?i l?p l?i; ch?n b�i, chuy?n b�i, t?m d?ng, �m l�?ng, tua, ng?u nhi�n, ch?n file v� th� m?c t? m�y.
- V?ng quay h?n h?, l? sao, �m SOS, voucher, checklist, polaroid, th� tay v� vi�n nang th?i gian.
- Ba mini-game: b?t tim, l?t h?nh, �o �n ?; t?i ?nh Story 9:16, chia s? ��?ng d?n.
- D? li?u t��ng t�c ��?c l�u trong `localStorage` tr�n t?ng tr?nh duy?t, kh�ng �?ng b? qua m?ng.

### 2. C?u tr�c

```text
DemNgayYeu/
??? index.html                  # Giao di?n
??? style.css                   # CSS, theme v� responsive
??? app.js                      # C?u h?nh LOVE_CONFIG & x? l?
??? favicon.svg                 # Bi?u t�?ng m?c �?nh
??? img/                        # ?nh t�y ch?nh
??? music/                      # B�i nh?c + playlist.json
??? scripts/
?   ??? generate-playlist.mjs    # Qu�t th� m?c nh?c
?   ??? check.mjs                # Ki?m tra c� ph�p v� ID giao di?n
??? .github/workflows/pages.yml # Tri?n khai t? �?ng
??? ASSET-LICENSES.md           # B?n quy?n t�i nguy�n
??? LICENSE                    # MIT cho m? ngu?n
??? README.md
```

### 3. C�ch ch?y tr�n m�y t�nh

**C�ch A � kh�ng c�i g?:** m? trang repo, ch?n **Code ? Download ZIP**, gi?i n�n. M? `index.html` b?ng Chrome, Edge, Firefox ho?c Safari. H?u h?t t�nh n�ng ho?t �?ng tr?c ti?p; n?u playlist t? t?o kh�ng t?i ��?c v? c� ch? `file://`, d�ng n�t **Ch?n MP3**/**Ch?n th� m?c** ho?c khai b�o `music.files` trong `app.js`.

**C�ch B � localhost (�? xu?t):** c�i [Node.js](https://nodejs.org/) v� [Git](https://git-scm.com/) n?u ch�a c�. Trong PowerShell ho?c Terminal:

```bash
git clone https://github.com/duongdvh/DemNgayYeu.git
cd DemNgayYeu
node scripts/generate-playlist.mjs
node scripts/check.mjs
npx --yes http-server . -p 8080 -c-1
```

M? `http://localhost:8080`. Nh?n `Ctrl+C` trong Terminal �? t?t m�y ch?. L?nh `npx` c?n Internet l?n �?u �? t?i `http-server` t? npm.

N?u �? c�i Python 3, c� th? ch?y kh�ng c?n npm:

```bash
python -m http.server 8080
```

N?u m? tr�n �i?n tho?i c�ng Wi-Fi, ch?y HTTP server tr�n m�y t�nh, d�ng IP LAN c?a m�y thay localhost. Ch? m? c?ng trong m?ng b?n tin c?y.

### 4. S?a th�ng tin c?a c?p ��i trong app.js

M? th� m?c b?ng VS Code ho?c tr?nh so?n th?o v�n b?n. ? �?u `app.js`, t?m `const LOVE_CONFIG` v� s?a c�c tr�?ng, kh�ng c?n ch?nh logic b�n d�?i. D? li?u m?c �?nh:

```js
startDate: '2026-01-01T00:00:00+07:00',
passcode: '0101',
allowQuickOpen: true,
defaultTheme: 'dreamy',
```

| Tr�?ng | C�ng d?ng |
| --- | --- |
| `title` | T�n website |
| `startDate` | Ng�y gi? y�u; `+07:00` l� m�i gi? Vi?t Nam |
| `passcode`, `allowQuickOpen` | M?t m? m? kh�a trang tr� / n�t m? nhanh |
| `boy`, `girl` | T�n, ?nh, emoji, sinh nh?t, cung ho�ng �?o, s? th�ch, c�u n�i |
| `texts` | Ti�u �?, l?i ch�o, ch�n trang |
| `loveQuotes`, `wishStars` | Tr�ch d?n, �i?u �?c |
| `coupons`, `bucketList`, `wheelOptions` | Voucher, k? ho?ch, v?ng quay |
| `polaroids`, `letters`, `milestones` | K? ni?m, th� tay v� c?t m?c |
| `quiz` | C�u h?i mini-game |
| `music` | File nh?c, t? ph�t, l?p, ng?u nhi�n, �m l�?ng |

V� d? ch?nh t�n v� ?nh: �?i `boy.name`, `girl.name`; th�m ?nh v�o `img/` v� s?a `boy.avatar` th�nh `'img/ban-nam.jpg'`, `girl.avatar` th�nh `'img/ban-nu.jpg'`. N?u b? tr?ng, web hi?n th? emoji. D�ng `{{boy}}`, `{{girl}}`, `{{date}}` trong c�u ch? �? t�n v� ng�y ��?c c?p nh?t t? �?ng. �?t `days` trong th� ho?c c?t m?c t�nh t? ng�y b?t �?u.

> M?t m? n�y ch? l� hi?u ?ng giao di?n, ai xem m? ngu?n �?u �?c ��?c. Kh�ng nh?p m?t kh?u th?t, token, ?nh ri�ng t� ho?c th�ng tin nh?y c?m v�o repository public.

N?u b?n �?i c?u h?nh m� tr?nh duy?t v?n hi?n danh s�ch c?, m? DevTools ? Application / Storage ? Local Storage ? x�a **ch?** c�c kh�a b?t �?u b?ng `demngayyeu:`; thao t�c n�y x�a c�c ch?nh s?a c?c b?, kh�ng x�a file GitHub.

### 5. Th�m nh?c

1. Ch�p to�n b? t?p MP3 h?p l? v�o `music/` (g?m c? th� m?c con n?u mu?n). V� d?: `music/music (1).mp3` �?n `music/music (5).mp3`.
2. V?i m�y t�nh: ch?y `node scripts/generate-playlist.mjs`; script t?o `music/playlist.json` t? t?t c? file audio, s?p x?p theo t�n t? nhi�n (1, 2, 3�).
3. Ho?c s?a th? c�ng `LOVE_CONFIG.music.files`:

```js
music: {
  autoplay: true, loop: true, shuffle: false, volume: 70,
  files: ['music (1).mp3', 'music (2).mp3', 'music (3).mp3', 'music (4).mp3', 'music (5).mp3']
},
```

�?m b?o t�n v� ph?n m? r?ng tr�ng kh?p ho�n to�n (ph�n bi?t hoa/th�?ng tr�n GitHub Pages). Manifest t? t?o ��?c �u ti�n n?u c� b�i; n?u manifest tr?ng, web l?y danh s�ch t? c?u h?nh. �?t `loop: false` �? d?ng khi h?t danh s�ch tu?n t?. Tr?nh duy?t c� th? ch?n �m thanh tr�?c t��ng t�c �?u ti�n: nh?n M? kh�a ho?c Ph�t. N?u d�ng n�t ch?n MP3 / th� m?c, c�c b�i ch? ph�t tr�n thi?t b? hi?n t?i, kh�ng upload l�n GitHub. Th? t? ph�t c� th? �?i b?ng c�ch �?t ti?n t? `01-`, `02-` cho t�n t?p.

### 6. Ch?nh tr?c ti?p tr�n GitHub (kh�ng c?n PC)

1. ��ng nh?p GitHub, m? [repository](https://github.com/duongdvh/DemNgayYeu) ho?c fork v? t�i kho?n c?a b?n.
2. Ch?n `app.js` ? bi?u t�?ng b�t ch? **Edit this file** (ho?c nh?n `.` �? m? github.dev) ? c?p nh?t `LOVE_CONFIG`.
3. Ch?n **Commit changes**, vi?t m� t? r? n?i dung v?a s?a, commit l�n `main` n?u l� ch? repo ho?c g?i pull request.
4. Th�m ?nh / nh?c: v�o `img/` ho?c `music/` ? **Add file ? Upload files**, ch?n file ? commit. Ki?m tra quy?n ph�n ph?i tr�?c khi ��ng.
5. N?u d�ng workflow GitHub Pages, danh s�ch nh?c ��?c t?o t? �?ng khi tri?n khai. N?u ch?n tri?n khai t? nh�nh, c?p nh?t `music/playlist.json` ho?c danh s�ch `music.files` th? c�ng.

### 7. ��a website l�n GitHub Pages

**�? xu?t: GitHub Actions** � t? qu�t th� m?c nh?c m?i l?n push.

1. V�o **Settings ? Pages**, m?c **Build and deployment ? Source** ch?n **GitHub Actions**.
2. V�o **Actions** ? workflow `Deploy DemNgayYeu to GitHub Pages` ? **Run workflow** (ho?c push l�n `main`).
3. Ch? hai job `build` v� `deploy` th�nh c�ng. M? URL hi?n th? t?i Settings ? Pages. �?a ch? m?c �?nh c?a repo n�y l� `https://duongdvh.github.io/DemNgayYeu/`.

**C�ch ��n gi?n:** ch?n **Deploy from a branch ? main ? /(root) ? Save**. Khi d�ng c�ch n�y, manifest s? kh�ng ��?c t? qu�t; c?n commit `music/playlist.json` c�ng n?i dung nh?c ho?c d�ng `music.files` trong `app.js`.

**�?y thay �?i t? m�y t�nh:**

```bash
git add .
git commit -m "Customize love diary"
git push origin main
```

V?i b?n fork, `origin` s? tr? t?i repo fork. Thay �?i GitHub Pages c� th? c?n v�i ph�t; t?i l?i trang ho?c d�ng Ctrl+F5. T?t c? li�n k?t n?i b? �?u t��ng �?i n�n website ch?y ��ng d�?i ��?ng d?n `/DemNgayYeu/`.

### 8. Kh?c ph?c l?i th�?ng g?p

| L?i | C�ch kh?c ph?c |
| --- | --- |
| Kh�ng ph�t nh?c | M? kh�a r?i nh?n Ph�t; ki?m tra file c� t?n t?i, �?nh d?ng v� t�n. |
| Nh?c m?i kh�ng xu?t hi?n | T?o l?i manifest ho?c ch? workflow ch?y; n?u deploy t? branch th? c?n c?p nh?t playlist th? c�ng. |
| ?nh kh�ng hi?n | Ki?m tra URL, t�n file v� �u�i ?nh; d�ng ��?ng d?n `img/ten-anh.jpg`. |
| Ng�y kh�ng ��ng | Ki?m tra chu?i ISO `startDate` v� m�i gi?; ng�y trong t��ng lai hi?n th? 0. |
| GitHub Pages 404 | Ki?m tra Source, nh�nh v� Actions; `index.html` ph?i ? th� m?c g?c. |
| �?i t�n m� v?n hi?n d? li?u checklist c? | X�a c�c kh�a localStorage c?a DemNgayYeu sau khi sao l�u d? li?u c?n gi?. |

### 9. Gi?y ph�p & quy?n ri�ng t�

M? ngu?n ��?c ph�t h�nh theo **MIT**; gi? l?i th�ng b�o b?n quy?n v� gi?y ph�p khi sao ch�p. N?i dung nh?c, ?nh v� t� li?u b�n th? ba c� quy?n ri�ng �?c l?p; xem [ASSET-LICENSES.md](ASSET-LICENSES.md). GitHub Pages l� website public: ch? chia s? d? li?u �? �?ng ? c�ng khai. D? li?u t��ng t�c ? tr?nh duy?t c� th? m?t khi x�a cookies/site data ho?c chuy?n thi?t b?.

</details>

<details>
<summary>???? English � Complete guide</summary>

## ???? English

### Features

Live day, hour, minute and second counter; automatically calculated milestones; configurable couple profiles; four themes; decorative lock screen; sequential looping audio player with seeking, shuffle, volume, multi-file/folder import; date wheel, wish jar, hug, coupons, bucket list, memory photos, letters, milestone capsules, three mini-games and downloadable story images. No backend or API keys. Interactive changes are kept in the current browser's local storage.

### Run locally

Download the repository using **Code ? Download ZIP**, extract and open `index.html` in a current browser. If the browser blocks fetching a local playlist JSON from `file://`, use the local audio picker or configure filenames in `app.js`.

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

Fork this public repository, then open `app.js` and use **Edit this file** to edit the configuration. Commit changes. Upload authorized photos in `img/` and audio in `music/` using **Add file ? Upload files**. With GitHub Actions, the manifest is created automatically for each deployment. When using deploy-from-branch, update `music/playlist.json` yourself or set `music.files` in `app.js`.

Enable **Settings ? Pages ? Source ? GitHub Actions** and then run the included `Deploy DemNgayYeu to GitHub Pages` workflow. After a successful build/deploy, open the URL shown in Pages. Alternatively use **Deploy from a branch ? main ? /(root)**; no automatic audio discovery in branch mode. Push future changes using `git add .`, `git commit -m "Customize diary"`, `git push origin main`.

Troubleshooting: for 404, confirm Pages source and `index.html`; for blocked playback, interact with the Play button and check audio paths; for stale settings, refresh or reset local data; for missing images, validate case-sensitive paths. See [GitHub Pages documentation](https://docs.github.com/en/pages) for more.

### License

MIT for source code and repository documentation. Audio and photos require their own rights and attribution, independent of the code license. See [ASSET-LICENSES.md](ASSET-LICENSES.md). The project is public; publish only information you are authorized to share.

</details>
