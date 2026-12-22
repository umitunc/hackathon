# Contributing to Truncgil Hackathon

Thank you for your interest in contributing to **Truncgil Hackathon (`hackathon.truncgil.com`)**! We follow an **Issue-First, Pull-Request-Driven** workflow.

- **Engineering Constitution:** [AGENTS.md](AGENTS.md)
- **Product Requirements (PRD):** [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- **Portal:** [intern.truncgil.com](https://intern.truncgil.com)

---

## 1. How to Claim an Issue (Self-Assign)

1. Browse open, unassigned issues on the [Issues tab](https://github.com/umitunc/hackathon/issues).
2. Comment **`/assign`** (or `/claim`) on the issue you want to work on.
   - Our GitHub Action will automatically assign the issue to you.
   - To keep tasks moving fairly, each contributor can hold up to **2 active open issues** at a time.
3. If your plans change and you can no longer work on the issue, comment **`/unassign`** so another contributor can pick it up.

---

## 2. Branching & Pull Request Workflow

1. Create a dedicated branch from `main`:
   - `feature/<topic>` — new feature
   - `fix/<topic>` — bug fix
   - `docs/<topic>` — documentation update
   - `chore/<topic>` — tooling, config, or build work
2. Follow **Semantic Atomic Commits** (Conventional Commits):
   - `<type>(<scope>): <short imperative summary>`
   - Examples: `feat(mentor): enforce 1:1 mentor capacity guard`, `fix(cutoff): mark post-deadline commits as invalid`
3. Open a **Pull Request** targeting `main` and include **`Closes #<issue-number>`** in the PR description.

---

## 3. Engineering Standards (Required)

Before opening a PR, verify your changes meet [AGENTS.md](AGENTS.md):

- **Clean Architecture & SOLID:** Keep dependencies pointing inward (`presentation → application → domain ← infrastructure`).
- **300-Line File Limit:** No source or stylesheet file (`.php`, `.ts`, `.tsx`, `.css`, etc.) may exceed **300 lines**.
- **UI Kit (`truncgil-uxigl`):** Frontend UI must use `truncgil-uxigl` only (no MUI, Ant Design, or Chakra UI).
- **Non-Invasive Monitoring & Cutoff Integrity:** Never add webcam/screen-capture proctoring; preserve `accepted_teams <= approved_mentors`, COI blocking, and `ends_at` hard cutoff validation.
- **Zero Client Secrets:** GitHub webhook secrets and backend credentials must never enter frontend builds (`dist/`).
- **Tests & Checks:** Ensure PHPStan/Pint, `tsc`, linter, and tests pass before requesting review.

---

# Truncgil Hackathon'a Katkıda Bulunma Rehberi (Türkçe)

**Truncgil Hackathon (`hackathon.truncgil.com`)** projesine katkıda bulunmak istediğin için teşekkürler! Geliştirme sürecimizi **Issue-First, Pull-Request-Driven** akışıyla yürütüyoruz.

- **Mühendislik Anayasası:** [AGENTS.md](AGENTS.md)
- **Proje Gereksinim Kılavuzu (PRD):** [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- **Portal:** [intern.truncgil.com](https://intern.truncgil.com)

---

## 1. Issue Üstlenme (Self-Assign)

1. [Issues sekmesi](https://github.com/umitunc/hackathon/issues) üzerinden açık ve atanmamış bir issue seç.
2. Çalışmak istediğin issue'nun altına **`/assign`** (veya `/claim`) yorumunu yaz.
   - GitHub Actions otomasyonu issue'yu otomatik olarak sana atayacaktır.
   - Her katkıcı aynı anda en fazla **2 açık issue** üstlenebilir.
3. Çalışamayacak olursan **`/unassign`** yorumuyla görevi serbest bırakabilirsin.

---

## 2. Branch ve Pull Request Akışı

1. `main` dalından konuya uygun bir branch oluştur (`feature/<konu>`, `fix/<konu>`, `docs/<konu>`, `chore/<konu>`).
2. **Semantic Atomic Commits** (Conventional Commits) formatına uy: `<type>(<scope>): <kısa emir kipinde açıklama>`.
3. `main` dalına hedefleyen bir **Pull Request** aç ve açıklamasına **`Closes #<issue-no>`** ekle.

---

## 3. Mühendislik Standartları (Zorunlu)

- **Clean Architecture & SOLID:** `presentation → application → domain ← infrastructure`.
- **Maksimum 300 Satır Kuralı:** Hiçbir kaynak kod veya stil dosyası **300 satırı** aşamaz.
- **Tasarım Kiti (`truncgil-uxigl`):** Frontend arayüzünde yalnızca `truncgil-uxigl` kullanılır.
- **İnvaziv Gözetim Yasağı & Kural Bütünlüğü:** Kamera/ekran kaydı eklenmez; 1:1 mentör kontenjanı (`accepted_teams <= approved_mentors`), COI ve `ends_at` cutoff kilidi korunur.
- **Sıfır İstemci Sırrı:** GitHub webhook secret ve backend anahtarları frontend `dist/` içine sızmaz.
- **Test ve Kontroller:** PHPStan/Pint, `tsc`, linter ve testler yeşil olmalıdır.
