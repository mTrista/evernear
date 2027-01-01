# 无穷附近 · Evernear MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify the open-source static community website for 「无穷附近 · Evernear」 (`@mTrista/evernear`) with a 5-scale Earth-to-Cosmos interactive explorer, 4 verified Chinese seed cards (real complex problems + future vision), Pagefind Chinese search, and 4 zero-backend Tencent/WeChat/Xiaowei ecosystem seams.

**Architecture:** Astro 5 static site (`output: 'static'`) backed by Git-versioned Markdown files in `src/content/problems/zh/` validated by Zod Content Collections. Pure SVG/CSS interactive scale explorer (`/atlas` + home scale strip) ensures instant direct loading inside mainland China WeChat without heavy WebGL or blocked overseas CDNs, while static build endpoints emit `/api/problems.json`, `/rss.xml`, and `/llms.txt` for WeKnora RSS sync, Mini Programs, and future hardware/Xiaowei skills.

**Tech Stack:** Astro 5, TypeScript, Tailwind CSS, Zod, Vitest, Pagefind, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-31-open-problem-hub-design.md` (copied from `/Users/a1/.orca/bots/google/memory/2026-12-31-open-problem-hub-design.md`).

## Global Constraints

- Brand: `无穷附近 · Evernear` (full name `Evernear Commons`), GitHub repo `@mTrista/evernear`, primary language `zh-CN`.
- Mainland China WeChat direct-open requirement: zero overseas font CDNs (`fonts.googleapis.com`, `fonts.gstatic.com`), zero blocked iframe embeds (Google Maps/YouTube/Giscus), zero Giscus widget in MVP.
- Visual aesthetic: warm editorial paper-and-ink (`#FAF8F4` paper background, `#F3EFE6` secondary surface, `#1F2328` ink text, `#5C646B` muted ink, `#245442` forest green primary accent, `#B45A3C` terracotta tension accent); system font stack only; no purple gradients, neon glows, or marketing fluff.
- Child privacy & licensing: code MIT, content CC BY-SA 4.0; family contributions are text summary + external link only (no file upload storage); `/contribute` and Issue templates must state minor de-identification rules (pseudonyms only, no real full names/faces/schools, guardian consent, public Git history warning).
- Tencent/WeChat seams: static `/api/problems.json`, `/rss.xml`, `/llms.txt`; Open Graph share tags; `PUBLIC_SUBMIT_FORM_URL` (falls back gracefully to GitHub Issue template URL when unset); `PUBLIC_WEKNORA_WIDGET_URL` (omitted when unset).
- Seed quality gate: all 4 seed files live under `src/content/problems/zh/` with public non-paywalled URLs (no `example.org`, no internal `ai.candobear.com` links).

## Review Focus

- External PRs proposing early `status: "exploring"` problems with only 1 perspective must pass Zod validation, while `recruiting` / `active` problems with fewer than 3 perspectives (or missing sources) must fail — pinned in Task 1 tests.
- Building with `PUBLIC_SUBMIT_FORM_URL` and `PUBLIC_WEKNORA_WIDGET_URL` unset must never produce broken `href="undefined"` links or inject empty `<script>` tags — pinned in Task 3 & Task 5 tests.
- Chinese titles, subtitles, quotes, and URLs containing `&`, `<`, `>`, or `"` must be XML-escaped in `/rss.xml` so WeKnora RSS sync parses cleanly — pinned in Task 5 tests.
- Duplicate `id` or `slug` values across Markdown files in `src/content/problems/zh/` must fail validation in tests/CI before merge — pinned in Task 2 tests.
- Built `dist/` HTML and JSON must contain zero `fonts.googleapis.com`, `fonts.gstatic.com`, `giscus.app`, or `example.org` references — pinned in Task 6 build-output smoke test.

---

## File Structure Map

- `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.env.example` — project config and scripts (`dev`, `build`, `test`, `check`).
- `src/lib/schema.ts` — pure Zod schemas & domain constants (`SCALES`, `KINDS`, `STATUSES`, `problemFrontmatterSchema`, `validateUniqueIdentifiers`).
- `src/content.config.ts` — Astro Content Collections config pointing `problems` to `src/content/problems/zh` using `problemFrontmatterSchema`.
- `src/lib/site.ts` — site metadata, env helpers (`getSubmitFormUrl(envValue, context?)`, `getWeKnoraWidgetUrl(envValue)`), GitHub URL helpers, and XML escaping helper (`escapeXml`).
- `src/content/problems/zh/001-ai-and-planet.md` .. `004-tunnels-and-starlink.md` — 4 verified seed Markdown files.
- `src/styles/global.css` — Tailwind v4 import + custom paper-and-ink theme tokens & typography rules.
- `src/layouts/BaseLayout.astro` — shared chrome (header nav, footer with MIT + CC BY-SA 4.0 + takedown contact, OG meta, optional `PUBLIC_WEKNORA_WIDGET_URL` loader).
- `src/components/ScaleStrip.astro`, `src/components/ProblemCard.astro`, `src/components/ScaleAtlas.astro`, `src/components/AgeLayersTabs.astro` — focused UI components.
- `src/pages/index.astro`, `src/pages/atlas.astro`, `src/pages/problems/[slug].astro`, `src/pages/contribute.astro`, `src/pages/about.astro` — the 5 core pages.
- `src/pages/api/problems.json.ts`, `src/pages/rss.xml.ts`, `src/pages/llms.txt.ts` — static machine-readable open endpoints.
- `src/lib/serializers.ts` — pure functions `serializeProblemsJson`, `renderRssXml`, `renderLlmsTxt` (unit-tested independently of Astro runtime).
- `tests/schema.test.ts`, `tests/seeds.test.ts`, `tests/site.test.ts`, `tests/serializers.test.ts`, `tests/build-smoke.test.ts` — Vitest test suite.
- `docs/superpowers/specs/2026-12-31-open-problem-hub-design.md`, `docs/superpowers/plans/2026-12-31-evernear-mvp-plan.md`, `README.md`, `CONTRIBUTING.md`, `CONTENT-LICENSE.md`, `.github/ISSUE_TEMPLATE/new-problem.yml`, `.github/ISSUE_TEMPLATE/contribution.yml`, `.github/workflows/ci.yml`.

---

### Task 1: Project Scaffold & Strict Progressive Zod Schema

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.env.example`
- Create: `src/lib/schema.ts`, `src/content.config.ts`
- Test: `tests/schema.test.ts`

**Interfaces:**
- Produces in `src/lib/schema.ts`:
  - `SCALES`: `readonly ['nearby', 'city', 'planet', 'orbit', 'cosmos']` + `SCALE_META` (label, range, description for L1–L5)
  - `KINDS`: `readonly ['problem', 'future_vision']`
  - `STATUSES`: `readonly ['exploring', 'recruiting', 'active']`
  - `problemFrontmatterSchema`: Zod schema with `.superRefine` enforcing `perspectives.length >= 1` for `exploring` and `perspectives.length >= 3` (each with `sources.length >= 1`) for `recruiting` / `active`, plus valid `http(s)://` URLs and optional `external_explorers` / `contributions`
  - `type ProblemFrontmatter = z.infer<typeof problemFrontmatterSchema>`
  - `validateUniqueIdentifiers(items: Array<{ id: string; slug: string }>): { ok: boolean; errors: string[] }`

- [ ] **Step 1: Initialize Astro 5 + TypeScript + Tailwind CSS + Vitest + Pagefind project config**
  - Configure `astro.config.mjs` with `output: 'static'`, `site: 'https://evernear.pages.dev'` (overridable via `SITE_URL` env), and Tailwind integration.
  - Set `package.json` scripts: `"dev": "astro dev"`, `"check": "astro check"`, `"test": "vitest run"`, `"build": "astro check && astro build && npx pagefind --site dist"`.
- [ ] **Step 2: Write failing schema unit tests in `tests/schema.test.ts`**
  - Assert `exploring` with 1 perspective passes `problemFrontmatterSchema.safeParse`.
  - Assert `recruiting` and `active` with only 2 perspectives fail validation with a descriptive message.
  - Assert invalid `scale` (e.g. `'galaxy'`), invalid `kind`, or non-http URL fails validation.
  - Assert `validateUniqueIdentifiers` detects duplicate `id` and duplicate `slug`.
- [ ] **Step 3: Run `npm test` to confirm FAIL**
  - Run: `npm test`
  - Expected: FAIL (`src/lib/schema.ts` not found).
- [ ] **Step 4: Implement `src/lib/schema.ts` and `src/content.config.ts`**
  - Wire `src/content.config.ts` with Astro 5 `glob({ pattern: '**/*.md', base: './src/content/problems/zh' })` and `schema: problemFrontmatterSchema`.
- [ ] **Step 5: Run `npm test` to verify PASS and commit**
  - Run: `npm test`
  - Expected: all tests in `tests/schema.test.ts` PASS.
  - Commit: `feat: scaffold astro project and progressive problem schema`

---

### Task 2: Import 4 Verified Seed Markdown Cards & Archive Spec/Plan Docs

**Files:**
- Create: `src/content/problems/zh/001-ai-and-planet.md`
- Create: `src/content/problems/zh/002-knowledge-preservation.md`
- Create: `src/content/problems/zh/003-urban-playgrounds.md`
- Create: `src/content/problems/zh/004-tunnels-and-starlink.md`
- Create: `docs/superpowers/specs/2026-12-31-open-problem-hub-design.md`
- Create: `docs/superpowers/plans/2026-12-31-evernear-mvp-plan.md`
- Test: `tests/seeds.test.ts`

**Interfaces:**
- Consumes: `problemFrontmatterSchema`, `validateUniqueIdentifiers` from `src/lib/schema.ts`.
- Produces: 4 schema-valid Markdown entries under `src/content/problems/zh/` ready for Astro Content Collections.

- [ ] **Step 1: Write failing seed integrity test in `tests/seeds.test.ts`**
  - Parse YAML frontmatter of every `.md` in `src/content/problems/zh/` (using `gray-matter` or YAML parser).
  - Assert at least 4 seed files exist (`001`–`004`), including at least one `kind: "future_vision"` and coverage across `nearby`, `planet`, and `orbit` scales.
  - Assert every file passes `problemFrontmatterSchema.safeParse` and `validateUniqueIdentifiers` returns `ok: true`.
  - Assert zero occurrences of `example.org` or `ai.candobear.com` across all seed files.
- [ ] **Step 2: Run `npm test` to verify FAIL**
  - Run: `npx vitest run tests/seeds.test.ts`
  - Expected: FAIL (seed files missing).
- [ ] **Step 3: Copy the 4 pre-authored seed Markdown files from `/Users/a1/.orca/bots/google/memory/evernear-seeds/` into `src/content/problems/zh/` and copy spec + plan into `docs/superpowers/`**
- [ ] **Step 4: Run tests and `astro check` to verify PASS and commit**
  - Run: `npm test && npm run check`
  - Expected: PASS with 0 errors.
  - Commit: `content: add 4 verified seed problems and future vision cards`

---

### Task 3: Core Layout, Theme, Home Page, and Problem Detail Page

**Files:**
- Create: `src/lib/site.ts`
- Create: `src/styles/global.css`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/ScaleStrip.astro`, `src/components/ProblemCard.astro`, `src/components/AgeLayersTabs.astro`
- Create: `src/pages/index.astro`, `src/pages/problems/[slug].astro`
- Test: `tests/site.test.ts`

**Interfaces:**
- Produces in `src/lib/site.ts`:
  - `SITE`: `{ brandZh: '无穷附近', brandEn: 'Evernear', fullNameEn: 'Evernear Commons', repo: 'mTrista/evernear', repoUrl: 'https://github.com/mTrista/evernear', description: string }`
  - `getSubmitFormUrl(envValue: string | undefined, context?: { problemId?: string; type?: 'problem' | 'perspective' | 'artifact' }): { url: string; isFallbackGithub: boolean }`
  - `getWeKnoraWidgetUrl(envValue: string | undefined): string | null`
  - `getGithubEditUrl(relativeFilePath: string): string`
  - `escapeXml(input: string): string`

- [ ] **Step 1: Write failing unit tests in `tests/site.test.ts`**
  - Assert `getSubmitFormUrl(undefined)` and `getSubmitFormUrl('')` fall back cleanly to `https://github.com/mTrista/evernear/issues/new/choose` with `isFallbackGithub: true` (never `undefined`).
  - Assert `getSubmitFormUrl('https://feishu.example/form')` returns that URL with `isFallbackGithub: false`.
  - Assert `getWeKnoraWidgetUrl(undefined)` and `getWeKnoraWidgetUrl('   ')` return `null`.
  - Assert `escapeXml('AI & <地球> "热"')` returns `'AI &amp; &lt;地球&gt; &quot;热&quot;'`.
- [ ] **Step 2: Run `npx vitest run tests/site.test.ts` to verify FAIL**
- [ ] **Step 3: Implement `src/lib/site.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, components, `src/pages/index.astro`, and `src/pages/problems/[slug].astro`**
  - Enforce warm paper-and-ink palette (`#FAF8F4`, `#F3EFE6`, `#1F2328`, `#5C646B`, `#245442`, `#B45A3C`), `max-w-3xl` editorial reading width on detail pages, system font stack only, OG/WeChat share meta, optional WeKnora widget script injected ONLY when `getWeKnoraWidgetUrl` is non-null.
  - Home page: manifesto hero, 5-level `ScaleStrip`, client-side filter controls (`kind`, `scale`, `tag`, `status`), Pagefind search input mount (`data-pagefind-ignore` on chrome), responsive `ProblemCard` grid.
  - Detail page (`/problems/[slug]`): all 6 sections from Spec §5.2 (`为什么值得问` / `多维思辨角 + 一手信源` / `分龄转译与行动阶梯` with interactive `AgeLayersTabs` + GitHub Issue claim link on `adult_tasks` / `公开探索传送门` with clear `国内直连` vs `需海外网络` badges / `社区实践与费曼回流` text+link cards / dual participation CTA with NO Giscus widget).
- [ ] **Step 4: Run `npm test && npm run check` to verify PASS and commit**
  - Commit: `feat: implement editorial theme, home page, and problem detail pages`

---

### Task 4: Interactive 5-Scale Earth-to-Cosmos Explorer (`/atlas`), `/contribute`, and `/about`

**Files:**
- Create: `src/components/ScaleAtlas.astro`
- Create: `src/pages/atlas.astro`
- Create: `src/pages/contribute.astro`
- Create: `src/pages/about.astro`

**Interfaces:**
- Consumes: `SCALES`, `SCALE_META` from `src/lib/schema.ts`, `SITE`, `getSubmitFormUrl` from `src/lib/site.ts`, `BaseLayout.astro`, `ProblemCard.astro`.
- Produces: Static routes `/atlas`, `/contribute`, `/about`.

- [ ] **Step 1: Build `src/components/ScaleAtlas.astro` and `src/pages/atlas.astro`**
  - Pure SVG + CSS concentric/orbital interactive scale explorer covering `L1 附近 (1m–1km)` → `L2 城市地网 (1km–1,000km)` → `L3 行星地球` → `L4 近地轨道` → `L5 星系深空宇宙`.
  - Include a smooth zoom slider / step selector + `全部 / 真实复杂问题 / 未来畅想` toggle so clicking or sliding any scale dynamically highlights that ring, filters matching cards below, and displays curated public visualization portals for that scale (NASA Eyes, NASA Worldview, OpenStreetMap, Starlink, 江山时序, maps.com, 国家数字图书馆, PubScholar 等) with `国内直连` / `需海外网络` badges.
  - Ensure full mobile touch friendliness and graceful no-JS readability.
- [ ] **Step 2: Build `src/pages/contribute.astro` and `src/pages/about.astro`**
  - `/contribute`: dual-track guide (non-tech parents/teachers/kids免登录投稿入口 + child privacy redlines: pseudonyms only, no faces/real full names/schools, text summary + external link, guardian consent, public Git history warning; developers: directory path `src/content/problems/zh/`, frontmatter template, PR workflow).
  - `/about`: 「无穷附近 · Evernear」brand manifesto (项飙“附近的消失” + “无穷”双关), 4 open-source principles, MIT + CC BY-SA 4.0 licensing, takedown contact policy, and relationship with 「晓葫芦」.
- [ ] **Step 3: Run `npm run check && astro build` to verify all 5 core routes render cleanly and commit**
  - Commit: `feat: add 5-scale cosmic explorer atlas, contribute, and about pages`

---

### Task 5: Static Machine-Readable Tencent/Open Ecosystem Endpoints (`/api/problems.json`, `/rss.xml`, `/llms.txt`)

**Files:**
- Create: `src/lib/serializers.ts`
- Create: `src/pages/api/problems.json.ts`
- Create: `src/pages/rss.xml.ts`
- Create: `src/pages/llms.txt.ts`
- Test: `tests/serializers.test.ts`

**Interfaces:**
- Produces in `src/lib/serializers.ts`:
  - `serializeProblemsJson(entries: ProblemRecord[], siteUrl: string): string`
  - `renderRssXml(entries: ProblemRecord[], siteUrl: string): string`
  - `renderLlmsTxt(entries: ProblemRecord[], siteUrl: string): string`

- [ ] **Step 1: Write failing serializer tests in `tests/serializers.test.ts`**
  - Assert `serializeProblemsJson` outputs valid JSON containing `version`, `brand`, `generated_at`, `count`, and `items[]` with `id`, `slug`, `url`, `kind`, `scale`, `title`, `tension`, `age_layers`, `external_explorers`, `perspectives`.
  - Assert `renderRssXml` outputs valid RSS 2.0 XML (`<rss version="2.0">`) and properly escapes `&`, `<`, `>`, `"` in titles/descriptions/links.
  - Assert `renderLlmsTxt` lists brand summary, all problem/vision URLs, and `/api/problems.json` & `/rss.xml` endpoints.
- [ ] **Step 2: Run `npx vitest run tests/serializers.test.ts` to verify FAIL**
- [ ] **Step 3: Implement `src/lib/serializers.ts` and the 3 Astro static endpoint routes**
- [ ] **Step 4: Run `npm test && npm run check` to verify PASS and commit**
  - Commit: `feat: add static problems json, rss feed, and llms.txt ecosystem seams`

---

### Task 6: Open-Source Governance, CI, Pagefind Full Build, and Build-Output Smoke Verification

**Files:**
- Create: `README.md`, `CONTENT-LICENSE.md`, `CONTRIBUTING.md`
- Create: `.github/ISSUE_TEMPLATE/new-problem.yml`, `.github/ISSUE_TEMPLATE/contribution.yml`
- Create: `.github/workflows/ci.yml`
- Test: `tests/build-smoke.test.ts`

**Interfaces:**
- Consumes: `dist/` built by `npm run build` (`astro check && astro build && npx pagefind --site dist`).

- [ ] **Step 1: Create `README.md`, `CONTENT-LICENSE.md` (CC BY-SA 4.0 summary & attribution), `CONTRIBUTING.md` (Chinese contribution guide + child privacy checklist), GitHub Issue templates, and `.github/workflows/ci.yml` (Node 22, `npm ci`, `npm test`, `npm run build`)**
- [ ] **Step 2: Write `tests/build-smoke.test.ts` (runs after build or skips only if `dist/` absent when explicitly filtered)**
  - Verify `dist/index.html`, `dist/atlas/index.html`, `dist/contribute/index.html`, `dist/about/index.html`, all 4 `dist/problems/*/index.html`, `dist/api/problems.json`, `dist/rss.xml`, `dist/llms.txt`, and `dist/pagefind/pagefind.js` exist.
  - Scan all generated HTML & JSON in `dist/` and assert ZERO occurrences of `fonts.googleapis.com`, `fonts.gstatic.com`, `giscus.app`, `example.org`, `href="undefined"`, or empty `<script src="">`.
- [ ] **Step 3: Run full build + full test suite**
  - Run: `npm run build && npm test`
  - Expected: `astro check` 0 errors, `astro build` builds all pages + endpoints, `pagefind` indexes pages, all Vitest suites including `build-smoke.test.ts` PASS.
- [ ] **Step 4: Commit, push branch `feat/mvp-v1`, and open PR on `@mTrista/evernear`**
  - Run: `git push -u origin feat/mvp-v1 && gh pr create --title 'feat: 无穷附近 · Evernear MVP 第一版' --body '...'`
  - Note: Do NOT merge the PR automatically; return the PR URL and verification output to `晓葫芦`.
