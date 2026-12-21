---
title: "CMSS-org.github.io — LLM Wiki Schema"
repo: "cmss-org/CMSS-org.github.io"
organization: "cmss-org"
type: schema
languages: [en, az]
tags: [llm-wiki, schema, cmss-org, github-pages, privacy-boundary]
created: 2026-12-20
updated: 2026-12-20
---

# `SCHEMA.md` — CMSS-org.github.io LLM Wiki Schema

## 🇬🇧 English

### 1. Repository & Wiki Purpose
`cmss-org/CMSS-org.github.io` is the public GitHub Pages deployment and visual media asset repository for **CarboxMol Scientific Society (CMSS)** (`https://cmss-org.github.io/`).

This repository implements the 3-layer Karpathy LLM Wiki architecture strictly inside `llm-wiki/`:
- **Layer 1 (Raw Sources):** Existing public files on `main` ([README.md](../README.md), `.github/workflows/deploy.yml`, and public brand/event visual assets), cataloged in [raw/README.md](raw/README.md).
- **Layer 2 (The Wiki):** Curated, bilingual (EN + AZ), cross-linked knowledge base starting at [index.md](index.md).
- **Layer 3 (The Schema):** This file (`llm-wiki/SCHEMA.md`) ONLY.

### 2. Strict Privacy & Publishing Boundary
1. **NO Root Instruction Files:** Do NOT create `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, or `.cursorrules` at the repository root. All schema rules live exclusively in `llm-wiki/SCHEMA.md`.
2. **Public Files Only:** Document ONLY public files visibly present on `main` in `CMSS-org.github.io` (public [README.md](../README.md), `.github/workflows/deploy.yml`, and public image/icon files). As stated in [README.md](../README.md), source code is maintained privately in `cmss-org/CMSS-org`; NEVER mention private archive files or internal drafts.
3. **100% Grounded:** Never invent unverified HTML pages, CSS, JS, or personnel not visibly present in `CMSS-org.github.io`.
4. **Bilingual Requirement:** Every file in `llm-wiki/` must provide complete content in both English and Azerbaijani.
5. **Obsidian Graph Integrity:** Every wiki file must be linked from [index.md](index.md) and cross-linked with zero broken links and zero orphan pages.
6. **Chronological Logging:** Record every ingest or maintenance pass in [log.md](log.md).

---

## 🇦🇿 Azərbaycan dili

### 1. Repozitoriya və Vikinin Məqsədi
`cmss-org/CMSS-org.github.io` **CarboxMol Scientific Society (CMSS)** (`https://cmss-org.github.io/`) üçün ictimai GitHub Pages yerləşdirmə və vizual media aktivləri repozitoriyasıdır.

Bu repozitoriya 3 qatlı Karpathy LLM Wiki arxitekturasını yalnız `llm-wiki/` qovluğu daxilində tətbiq edir:
- **Qat 1 (Xam Mənbələr):** `main` budağındakı mövcud ictimai fayllar ([README.md](../README.md), `.github/workflows/deploy.yml` və ictimai brend/tədbir vizual aktivləri), kataloq: [raw/README.md](raw/README.md).
- **Qat 2 (Viki):** [index.md](index.md) faylından başlayan ikidilli (EN + AZ) və çarpaz əlaqəli bilik bazası.
- **Qat 3 (Sxem):** Yalnız bu fayl (`llm-wiki/SCHEMA.md`).

### 2. Ciddi Məxfilik və Nəşr Sərhədi
1. **Kök Qovluqda Agent Faylı YOXDUR:** Repozitoriyanın kökündə `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` və ya `.cursorrules` YARATMAYIN. Sxem yalnız `llm-wiki/SCHEMA.md` faylında saxlanılır.
2. **Yalnız İctimai Fayllar:** Yalnız `CMSS-org.github.io` repozitoriyasının `main` budağında açıq görünən ictimai faylları ([README.md](../README.md), `.github/workflows/deploy.yml` və ictimai şəkil/ikona faylları) sənədləşdirin. [README.md](../README.md) faylında qeyd olunduğu kimi mənbə kodu `cmss-org/CMSS-org` repozitoriyasında məxfi saxlanılır; məxfi arxiv fayllarından və ya daxili qaralamalardan HEÇ VAXT bəhs etməyin.
3. **100% Real Faktlara Əsaslanma:** `CMSS-org.github.io` daxilində görünməyən HTML, CSS, JS və ya şəxs məlumatlarını uydurmayın.
4. **İkidillilik Tələbi:** `llm-wiki/` altındakı hər bir fayl həm ingilis, həm də Azərbaycan dilində tam məzmun daşımalıdır.
5. **Obsidian Qraf Bütövlüyü:** Bütün viki səhifələri [index.md](index.md) faylından əlaqələndirilməli, qırıq link və yetim səhifə olmamalıdır.
6. **Xronoloji Qeydiyyat:** Hər yeniləmə [log.md](log.md) faylına yazılmalıdır.
