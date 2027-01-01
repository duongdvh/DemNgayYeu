<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Đếm Ngày Yêu

Couple diary with time counters, photos and date plans.


## Demo

<p align="center"><img src="img/web-mau.webp" width="880" alt="Đếm Ngày Yêu"></p>

Existing demo screenshot.

[Open demo / view releases](https://duongdvh.github.io/DemNgayYeu/?demo=1#today)

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

For couples collecting memories, tracking milestones and planning activities together.

## Features

- Vietnam-time counters, milestones, photos, diary and messages.
- Daily prompts/dates, wheels, coupons, checklist, games and Story images.
- Four themes, local audio, JSON backup/restore; isolated demo mode.

## Technology

HTML, CSS, JavaScript, localStorage, GitHub Pages.

## System requirements and installation

Requires a modern browser; no npm or build. For a local HTTP preview, install Git and Python 3, then run:

```bash
git clone https://github.com/duongdvh/DemNgayYeu.git
cd DemNgayYeu
python -m http.server 8080
```

Open http://localhost:8080/. On Windows, use `py -m http.server 8080` if needed.

## Usage

Open demo, choose a mood, save a date idea and open the plan. In the main diary, edit names/start date, content settings and backup/restore. GitHub Pages is public.

## Configuration

`LOVE_CONFIG` in `app.js`: `startDate` (default `2026-01-01T00:00:00+07:00`), `boy`, `girl`, `defaultTheme`, `allowQuickOpen`, `texts`, `polaroids`, `coupons`, `milestones`, `music`. Local saved data takes precedence. Photos in `img/`; authorized music in `music/`, run `node scripts/generate-playlist.mjs`. The decorative DDMM passcode is not security.

## Directory structure

- `index.html`
- `app.js`
- `style.css`
- `img/`
- `music/`
- `scripts/`
- `ASSET-LICENSES.md`

## Testing

```sh
node scripts/check.mjs
```

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Why don’t edits appear?** Check stored settings, demo mode and cache. **No audio?** Use HTTP instead of `file://`, press play; autoplay may be blocked.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/DemNgayYeu/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/DemNgayYeu/blob/281e3f03d9c82e3c9087d76003e2c90f04677be7/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
