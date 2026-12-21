---
title: "CMSS-org.github.io — Web Architecture & Publishing"
repo: "cmss-org/CMSS-org.github.io"
organization: "cmss-org"
type: concept
languages: [en, az]
tags: [llm-wiki, concept, github-actions, github-pages, cmss-org]
created: 2026-12-20
updated: 2026-12-20
---

# Web Architecture & Publishing / Veb Arxitektura və Nəşr

## 🇬🇧 English

### 1. Decoupled `_deploy` Branch Publishing Model
As observed in `.github/workflows/deploy.yml` and recent `main` commit messages (e.g., `Deploy CMSS live site v4.7.4 from minified _deploy` and `ci: Split build & deploy Pages jobs to eliminate artifact metadata race + deploy v4.7.2`), `CMSS-org.github.io` uses a decoupled deployment pattern:
- **Trigger:** Runs on `push` to `main` or `workflow_dispatch`, serialized via `concurrency: { group: "pages", cancel-in-progress: false }`.
- **Artifact Source:** Rather than packaging `main` directly, the `build` job checks out `ref: _deploy` into `_site` with `fetch-depth: 1`, validates `_site/index.html` and `_site/version.json`, and removes `_site/.git` and `_site/.github`.
- **Split Build & Deploy Jobs:** Separating `build` (artifact creation/upload) and `deploy` (`needs: build`, running `actions/deploy-pages@v4`) avoids Pages artifact metadata race conditions.

### 2. Responsive & PWA Asset Strategy on `main`
The public assets committed on `main` demonstrate modern web delivery optimization:
- **Next-Gen Image Formats:** `cmss-seal-bg` is provided in `1x` and `2x` resolutions across `.avif`, `.webp`, and `.png`.
- **Full PWA Icon Coverage:** Standard (`192`, `512`), maskable (`192`, `512`), Apple touch (`apple-touch-icon.png`), and multi-size browser favicons (`16x16`, `32x32`, `.ico`).

### 3. Wiki Isolation Under `llm-wiki/`
Keeping the LLM Wiki inside `llm-wiki/` (with `llm-wiki/SCHEMA.md` and no root agent files) respects the repository's public-only boundary and does not interfere with `_deploy`-based GitHub Pages publishing.

### Related Links
- [Index](../index.md) | [Schema](../SCHEMA.md) | [Overview](../overview.md) | [Site Structure & Pages](../entities/site-structure-and-pages.md) | [Portal & Content Map](../syntheses/portal-and-content-map.md) | [Raw Sources](../raw/README.md) | [Log](../log.md)

---

## 🇦🇿 Azərbaycan dili

### 1. Ayrılmış `_deploy` Budaqlı Nəşr Modeli
`.github/workflows/deploy.yml` və `main` budağındakı son kommit mesajlarından (`Deploy CMSS live site v4.7.4 from minified _deploy`, `ci: Split build & deploy Pages jobs to eliminate artifact metadata race + deploy v4.7.2`) göründüyü kimi, `CMSS-org.github.io` ayrılmış yerləşdirmə modelindən istifadə edir:
- **Tətikləyici:** `main` budağına `push` və ya `workflow_dispatch` zamanı işə düşür və `concurrency: { group: "pages", cancel-in-progress: false }` ilə ardıcıllıq qorunur.
- **Artifakt Mənbəyi:** `main` budağını birbaşa yükləmək əvəzinə, `build` işi `ref: _deploy` istinadını `_site` qovluğuna çıxarır (`fetch-depth: 1`), `_site/index.html` və `_site/version.json` fayllarını yoxlayır və `_site/.git` / `_site/.github` qovluqlarını təmizləyir.
- **Bölünmüş Build və Deploy İşləri:** `build` (artifakt hazırlama/yükləmə) və `deploy` (`needs: build`, `actions/deploy-pages@v4`) mərhələlərinin ayrılması Pages artifakt metaməlumat yarışının qarşısını alır.

### 2. `main` Üzərində Responsiv və PWA Aktiv Strategiyası
`main` budağında saxlanılan ictimai aktivlər müasir veb optimallaşdırmasını əks etdirir:
- **Yeni Nəsil Şəkil Formatları:** `cmss-seal-bg` fonu `1x` və `2x` ölçülərində `.avif`, `.webp` və `.png` formatlarında təqdim olunur.
- **Tam PWA İkona Dəstəyi:** Standart (`192`, `512`), maskalana bilən (`192`, `512`), `apple-touch-icon.png` və klassik brauzer ikonları (`16x16`, `32x32`, `.ico`).

### 3. `llm-wiki/` Altında Viki İzolyasiyası
LLM Vikisinin `llm-wiki/` daxilində (`llm-wiki/SCHEMA.md` ilə və kök agent faylları olmadan) saxlanılması repozitoriyanın yalnız-ictimai sərhədini qoruyur və `_deploy` əsaslı GitHub Pages nəşrinə təsir etmir.

### Əlaqəli Keçidlər
- [İndeks](../index.md) | [Sxem](../SCHEMA.md) | [Ümumi İcmal](../overview.md) | [Sayt Strukturu və Səhifələr](../entities/site-structure-and-pages.md) | [Portal və Məzmun Xəritəsi](../syntheses/portal-and-content-map.md) | [Xam Mənbələr](../raw/README.md) | [Jurnal](../log.md)
