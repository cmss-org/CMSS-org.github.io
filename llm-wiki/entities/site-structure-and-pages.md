---
title: "CMSS-org.github.io — Site Structure & Pages"
repo: "cmss-org/CMSS-org.github.io"
organization: "cmss-org"
type: entity
languages: [en, az]
tags: [llm-wiki, entity, assets, workflow, cmss-org]
created: 2026-12-20
updated: 2026-12-20
---

# Site Structure & Pages / Sayt Strukturu və Səhifələr

## 🇬🇧 English

### 1. Public Root Structure on `main`
On branch `main`, `CMSS-org.github.io` deliberately maintains a flat layout of public visual assets alongside `README.md` and `.github/workflows/deploy.yml`:
- **Total Public Media Files on `main`:** 37 root files (1 `README.md`, 1 `.ico`, 16 `.png`, 16 `.jpg`, 2 `.avif`, 2 `.webp` — Wait: 16+16+2+2+1 `.ico` = 37 image/icon files + `README.md` + `.github/workflows/deploy.yml`).
- **Functional Asset Groups:**
  1. **Brand & Institutional Logos:** `cmss_logo.png`, `cmss_logo.jpg`, `carboxmol_logo.png`, `wcu-logo.png`.
  2. **Multi-Format Seal Backgrounds:** `cmss-seal-bg-{1x,2x}.{avif,webp,png}` (6 files providing AVIF/WebP/PNG fallback across 1x/2x resolutions).
  3. **Browser & PWA Icon Suite:** `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`.
  4. **Event & Community Media:**
     - Garib Murshudov Seminar series (`garib_murshudov_seminar_*.jpg`, 4 files)
     - TechBrains 2026 conference series (`techbrains*.jpg`, 8 files)
     - Leadership & collaboration (`president.jpg`, `suleyman_hajizadeh.jpg`, `carboxmol-virtulab-collab.jpg`)
     - Announcements (`wcu-approval-announcement.png`, `coordinator-recruitment.png`, `coordinator-recruitment-linkedin.png`, `free-trainings-coming-soon.png`)

### 2. Deployment Workflow & Production Entrypoint Verification
`.github/workflows/deploy.yml` (`Deploy CarboxMol Scientific Society (CMSS) to GitHub Pages`) defines two jobs:
- **`build`:** Checks out `ref: _deploy` into `_site` (`fetch-depth: 1`), verifies `_site/index.html` and `_site/version.json` exist, strips `_site/.git` and `_site/.github`, configures GitHub Pages (`actions/configure-pages@v5`), and uploads `_site` via `actions/upload-pages-artifact@v3`.
- **`deploy`:** Depends on `build` and runs `actions/deploy-pages@v4` targeting environment `github-pages`.

### Related Links
- [Index](../index.md) | [Schema](../SCHEMA.md) | [Overview](../overview.md) | [Web Architecture & Publishing](../concepts/web-architecture-and-publishing.md) | [Portal & Content Map](../syntheses/portal-and-content-map.md) | [Raw Sources](../raw/README.md) | [Log](../log.md) | [Repository README](../../README.md)

---

## 🇦🇿 Azərbaycan dili

### 1. `main` Budağında İctimai Kök Strukturu
`main` budağında `CMSS-org.github.io` `README.md` və `.github/workflows/deploy.yml` ilə yanaşı ictimai vizual aktivlərin yastı strukturunu saxlayır:
- **`main` Üzrə İctimai Media Faylları:** 37 şəkil/ikona faylı (`16 .png`, `16 .jpg`, `2 .avif`, `2 .webp`, `1 .ico`), üstəgəl `README.md` və `.github/workflows/deploy.yml`.
- **Funksional Aktiv Qrupları:**
  1. **Brend və Qurum Loqoları:** `cmss_logo.png`, `cmss_logo.jpg`, `carboxmol_logo.png`, `wcu-logo.png`.
  2. **Çoxformatlı Möhür Fonları:** `cmss-seal-bg-{1x,2x}.{avif,webp,png}` (1x/2x ölçülərdə AVIF/WebP/PNG dəstəyi verən 6 fayl).
  3. **Brauzer və PWA İkona Dəsti:** `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`.
  4. **Tədbir və İcma Mediası:**
     - Qərib Mürşüdov Seminarı seriyası (`garib_murshudov_seminar_*.jpg`, 4 fayl)
     - TechBrains 2026 konfrans seriyası (`techbrains*.jpg`, 8 fayl)
     - Rəhbərlik və əməkdaşlıq (`president.jpg`, `suleyman_hajizadeh.jpg`, `carboxmol-virtulab-collab.jpg`)
     - Elanlar (`wcu-approval-announcement.png`, `coordinator-recruitment.png`, `coordinator-recruitment-linkedin.png`, `free-trainings-coming-soon.png`)

### 2. Yerləşdirmə İş Axını və İstehsal Giriş Nöqtəsinin Yoxlanması
`.github/workflows/deploy.yml` (`Deploy CarboxMol Scientific Society (CMSS) to GitHub Pages`) iki işdən ibarətdir:
- **`build`:** `ref: _deploy` istinadını `_site` qovluğuna çıxarır (`fetch-depth: 1`), `_site/index.html` və `_site/version.json` fayllarının mövcudluğunu yoxlayır, `_site/.git` və `_site/.github` qovluqlarını silir, GitHub Pages-i konfiqurasiya edir (`actions/configure-pages@v5`) və `_site` artifaktını yükləyir (`actions/upload-pages-artifact@v3`).
- **`deploy`:** `build` işindən asılıdır və `github-pages` mühitinə `actions/deploy-pages@v4` ilə yerləşdirmə aparır.

### Əlaqəli Keçidlər
- [İndeks](../index.md) | [Sxem](../SCHEMA.md) | [Ümumi İcmal](../overview.md) | [Veb Arxitektura və Nəşr](../concepts/web-architecture-and-publishing.md) | [Portal və Məzmun Xəritəsi](../syntheses/portal-and-content-map.md) | [Xam Mənbələr](../raw/README.md) | [Jurnal](../log.md) | [Repozitoriya README](../../README.md)
