# Frontend Engineering Guide (`frontend/AGENTS.md`)

This document defines the binding frontend architecture, design system, localization, multi-tenant, and verification standards for **Truncgil Hackathon (`frontend/`)**, complementing the root [../AGENTS.md](../AGENTS.md).

---

## 1. Clean Architecture Layer Boundaries (Mandatory)

Dependencies must always point inward:

```text
Presentation  ──▶  Application  ──▶  Domain  ◀──  Infrastructure
```

- **`src/domain/`**: Pure TypeScript entities, value types (`ThemeMode`, `Locale`, `Tenant`, `AuthSession`, `StatusVariant`), ISP-compliant ports (`ApiPort`, `AuthPort`, `TenantPort`, `ThemeStoragePort`, `LocaleStoragePort`), and pure rules (`tenantRules.ts`). **Zero React, DOM, `localStorage`, or external UI imports allowed.**
- **`src/application/`**: Single-responsibility UseCase classes (`ResolveActiveTenantUseCase`, `SwitchTenantUseCase`, `ToggleThemeUseCase`, `SwitchLocaleUseCase`, `GetAuthSessionUseCase`). **May only import from `@domain/*`.**
- **`src/infrastructure/`**: Concrete adapters (`BrowserThemeStorage`, `BrowserLocaleStorage`, mock/HTTP adapters), `HACKATHON_PALETTE` theme tokens, key-safe `TR`/`EN` dictionaries, and `di/container.ts`.
- **`src/presentation/`**: `truncgil-uxigl` providers (`AppProvider`, `TenantProvider`, `LocaleProvider`), shared shell/components (`AppShell`, `BrandLogo`, `TenantSwitcher`, `ThemeToggle`, `LocaleToggle`, `StatusBadge`), styles, and thin page orchestrators (`40–150` lines).

---

## 2. File Size, Type Safety & Security Limits

1. **Hard 300-Line Limit:** No `.ts`, `.tsx`, `.css`, `.js`, or `.mjs` file may exceed **300 lines**. Files approaching **~220+ lines** must be refactored into focused modules (`npm run check:line-limit`).
2. **Strict TypeScript:** `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, and **`0` explicit `any`**.
3. **UI Kit Exclusivity (`truncgil-uxigl`):** Only `truncgil-uxigl` and `lucide-react` are permitted for UI controls and icons. Competing UI kits (MUI, Ant Design, Chakra UI, Tailwind) and `<iframe>` embeds are strictly forbidden.
4. **Zero Client Secrets:** Backend secrets (`GITHUB_WEBHOOK_SECRET`, `REVERB_APP_SECRET`, PATs, private keys) must never appear in source files or `dist/` bundles (`npm run check:secrets`).

---

## 3. Multi-Tenant, Theme & TR/EN i18n Rules

- **Multi-Tenant Context:** Active organization state flows exclusively through `TenantProvider` (`useTenant()`), resolved via `ResolveActiveTenantUseCase` and switched via `SwitchTenantUseCase`. Tenant branding tokens (`--hk-tenant-primary`, `--hk-tenant-accent`) update reactively on `document.documentElement`.
- **Dark / Light Theme:** Powered by `truncgil-uxigl` (`ThemeProvider`, `LiquidGlassProvider`, `ToastProvider`) using `HACKATHON_PALETTE` (`hackathon-gold-cyan`) and persisted via `ThemeStoragePort`.
- **TR / EN Localization:** All user-facing copy must come from `messages.tr.ts` and `messages.en.ts` with identical TypeScript keys (`TranslationKey`) via `useLocale()`. Switching locale updates `document.documentElement.lang`.

---

## 4. Feature-Based Directory Standard (`src/features/`)

Domain feature modules live under `@features/*` and delegate business orchestration to `@application/*`:

- `src/features/landing/` — Dynamic event & constitution showcase
- `src/features/transparency/` — Public rubric weights, locked release hashes & jury score breakdowns
- `src/features/session-monitor/` — Non-invasive Laravel Reverb WebSocket presence & heartbeat views
- `src/features/github-tracker/` — Repository binding, commit timeline & `ends_at` hard cutoff status
- `src/features/applications/` — Individual/team application, 1:1 mentor quota & QR check-in
- `src/features/jury/` — COI declaration & locked-snapshot rubric evaluation
- `src/features/admin/` — Event CRUD, constitution studio & mentor/jury approvals

---

## 5. Local Quality Gate Commands

Run inside `frontend/` before every commit or Pull Request:

```bash
npm run typecheck         # TypeScript strict check (tsc --noEmit)
npm run lint              # ESLint + Clean Architecture import boundary checks
npm run test:coverage     # Vitest unit/integration suite (>= 80% Domain & Application)
npm run check:line-limit  # Fails if any source/script file exceeds 300 lines
npm run build             # Production bundle build (tsc -b && vite build)
npm run check:secrets     # Scans dist/ for leaked secrets or private tokens
npm run verify            # Executes the complete 6-step CI fast gate sequentially
```
