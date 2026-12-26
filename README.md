<div align="center">
  <img src="docs/logo/truncgil-hackathon.png" alt="Truncgil Hackathon Emblem" width="112" />
  <br />
  <img src="docs/logo/truncgil-hackathon-fonttype.png" alt="Truncgil Hackathon" width="380" />

  <h3>Transparent, Live &amp; Fair Hackathon Management Platform</h3>

  <p>
    End-to-end <strong>physical, remote, and hybrid</strong> hackathon management for <code>hackathon.truncgil.com</code> — featuring <strong>1:1 mentor quota locking</strong>, <strong>Laravel Reverb WebSocket presence tracking</strong>, <strong>GitHub <code>ends_at</code> hard cutoff locking</strong>, <strong>editable constitutional rubrics</strong>, and <strong>publicly audited jury scoring</strong> powered by the <strong>UXIGL</strong> design system.
  </p>

  <p>
    <a href="https://hackathon.truncgil.com/"><img src="https://img.shields.io/badge/Platform-hackathon.truncgil.com-0EA5E9?style=for-the-badge" alt="Platform" /></a>
    <a href="https://uxigl.truncgil.com/"><img src="https://img.shields.io/badge/Design%20System-truncgil--uxigl-F59E0B?style=for-the-badge" alt="UXIGL" /></a>
    <a href="docs/REQUIREMENTS.md"><img src="https://img.shields.io/badge/PRD-REQUIREMENTS.md-1050B0?style=for-the-badge" alt="PRD" /></a>
    <img src="https://img.shields.io/badge/Timeline-8%20Weeks-10B981?style=for-the-badge" alt="8 Weeks" />
  </p>
</div>

---

<div align="center">
  <img src="landing/public/assets/mockup/01-hackathon-command-center.jpg" alt="Truncgil Hackathon Command Center — Dark Mode" width="100%" />
</div>

## Overview

Traditional hackathons rely on scattered tools (Google Forms, spreadsheets, manual chat tracking, and static pages), making it hard to measure participation fairly, prevent late code edits after deadlines, or publish transparent scoring rules.

**Truncgil Hackathon (`hackathon.truncgil.com`)** unifies the entire lifecycle under one auditable platform built on **Laravel 12 + Reverb WebSockets**, **React 19 + TypeScript**, **MySQL 8**, **Redis**, and **`truncgil-uxigl`**.

- **Portal:** [intern.truncgil.com](https://intern.truncgil.com)
- **Requirements (PRD):** [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- **Complexity / Duration:** `advanced` · 8 weeks
- **Stack:** `Laravel 12` · `PHP` · `Laravel Reverb WS` · `React 19` · `TypeScript 5.8` · `truncgil-uxigl` · `MySQL 8` · `Redis` · `GitHub API & Webhooks` · `Docker`

---

## Core Capabilities

| Code | Module | Description |
| :--- | :--- | :--- |
| **FR-01** | **Physical, Remote & Hybrid Modes** | Timezone-aware strict `starts_at` – `ends_at` windows, venue QR check-in, online rooms, tracks, prizes, and sponsor management. |
| **FR-02** | **UXIGL Landing & Transparency** | Public portal publishing constitutional acceptance rules, rubric weights, locked release hashes, and per-criterion jury score breakdowns. |
| **FR-03** | **Editable Constitution & Rubrics** | Global acceptance and jury rubric template inherited and overridden per hackathon or track (validated to sum to **100%**). |
| **FR-05** | **1:1 Mentor Quota Lock** | Every accepted team must have 1 approved mentor (`accepted_teams <= approved_mentors`). Full quotas auto-queue applicants as `waitlisted`, and Mentor = Jury conflicts trigger automatic COI blocking. |
| **FR-06** | **WebSocket Presence Monitoring** | Non-invasive Laravel Reverb presence & heartbeat client tracking `online` / `active` / `idle` / `offline` states and durations — zero webcams or screen recording. |
| **FR-07 · 08** | **GitHub Repo & `ends_at` Hard Cutoff** | Mandatory GitHub repository integration with Intern App-style commit/contributor timelines. Final valid commit and release are locked at `ends_at`; any later push is automatically marked `invalid`. |
| **FR-09 · 10** | **Jury Evaluation & COI** | Jury application/approval, COI declarations, and weighted rubric scoring strictly against locked cutoff snapshots. |
| **FR-11** | **Verifiable Certificates** | Unique QR-verifiable PDF certificates (`/verify/{code}`) for winners, participants, mentors, and jury members. |

---

## Application UI Showcase (Dark & Light Themes)

All core screens were designed for the **UXIGL Liquid Glass** aesthetic using the **Amber Gold** and **Electric Cyan / Cobalt** brand spectrum derived from the official logos.

| # | Screen | Dark Mode | Light Mode |
| :-: | :--- | :---: | :---: |
| **01** | **Live Command Center & WS Presence** | <img src="landing/public/assets/mockup/01-hackathon-command-center.jpg" width="260" alt="Command Center Dark" /> | <img src="landing/public/assets/mockup/01-hackathon-command-center-light.jpg" width="260" alt="Command Center Light" /> |
| **02** | **GitHub Cutoff Engine (`ends_at` Lock)** | <img src="landing/public/assets/mockup/02-github-cutoff-engine.jpg" width="260" alt="GitHub Cutoff Dark" /> | <img src="landing/public/assets/mockup/02-github-cutoff-engine-light.jpg" width="260" alt="GitHub Cutoff Light" /> |
| **03** | **1:1 Mentor Quota & QR Check-in** | <img src="landing/public/assets/mockup/03-mentor-quota-matching.jpg" width="260" alt="Mentor Quota Dark" /> | <img src="landing/public/assets/mockup/03-mentor-quota-matching-light.jpg" width="260" alt="Mentor Quota Light" /> |
| **04** | **Constitution & Rubric Studio** | <img src="landing/public/assets/mockup/04-constitution-rubric-studio.jpg" width="260" alt="Rubric Studio Dark" /> | <img src="landing/public/assets/mockup/04-constitution-rubric-studio-light.jpg" width="260" alt="Rubric Studio Light" /> |
| **05** | **Transparency Portal & Certificate** | <img src="landing/public/assets/mockup/05-transparency-scores-certificate.jpg" width="260" alt="Transparency Dark" /> | <img src="landing/public/assets/mockup/05-transparency-scores-certificate-light.jpg" width="260" alt="Transparency Light" /> |

---

## Architecture & Engineering Principles

- **Clean Architecture Dependency Rule:** `Presentation -> Application -> Domain <- Infrastructure`
- **SOLID Domain Services:** `MentorCapacityGuard`, `CommitDeadlineValidator`, `ReleaseCutoffLockService`, `ActivitySessionTracker`, and `ConstitutionResolver`.
- **Modularity:** Strict no god-file guideline (~250–300 lines max per controller, service, hook, or React component).
- **Testing Target:** 80%+ Domain & Application test coverage (Pest / PHPUnit, Vitest, Playwright E2E).

---

## One-Command Docker Development Setup

The full local stack (**Nginx Edge Proxy**, **PHP 8.4-FPM**, **Laravel Reverb WebSockets**, **Redis Queue Worker**, **MySQL 8**, **Redis 7**, and **Frontend SPA**) runs via Docker Compose with healthchecks and zero committed secrets.

### 1. Start the Stack

```bash
cp .env.example .env   # Optional: safe defaults work out of the box
docker compose up -d --build
```

### 2. Verify Service Health (`7/7 healthy`)

```bash
docker compose ps
```

| Service | Container Role | Default Host Port | Edge Route / Health Probe |
| :--- | :--- | :---: | :--- |
| **`nginx`** | Edge HTTP & WebSocket Reverse Proxy | `8080` (`NGINX_PORT`) | `/`, `/api`, `/app`, `/embed.js`, `/healthz` |
| **`frontend`** | Multi-stage Node 22 + Nginx SPA & Embed Asset Server | Internal (`80`) | Proxied via `http://localhost:8080/` & `/embed.js` |
| **`app`** | PHP 8.4-FPM Application Runtime (`UTC`, Composer 2) | Internal (`9000`) | Proxied via `http://localhost:8080/api` |
| **`reverb`** | Laravel Reverb WebSocket Server (standby-aware) | `8081` (`REVERB_PORT`) | Proxied via `ws://localhost:8080/app` |
| **`queue`** | Redis Queue Worker (signal & standby-aware) | Internal | Redis ping + worker readiness check |
| **`mysql`** | MySQL 8.0 (`utf8mb4`, `+00:00` UTC, `mysql_data`) | `3306` (`MYSQL_PORT`) | `mysqladmin ping` |
| **`redis`** | Redis 7 Alpine (`appendonly`, `redis_data`) | `6379` (`REDIS_PORT`) | `redis-cli ping` |

### 3. Stop & Clean Up Volumes

```bash
docker compose down -v
```

---

## Landing Page (`landing/`)

The promotional presentation site lives in [`landing/`](landing/) and uses React 19, TypeScript 5.8, Vite 6, `lucide-react`, and `truncgil-uxigl` with:
- Dark / Light theme switching (including automatic mockup image switching)
- Turkish (`TR`) / English (`EN`) localization
- Touch swipe & desktop drag **marquee carousels** for cards and tabs
- Fullscreen Lightbox mockup gallery
- SEO & GEO structured metadata (`JSON-LD @graph`, `llms.txt`, `robots.txt`, `sitemap.xml`)

### Running the Landing Page Locally

```bash
cd landing
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## Brand Assets

| Asset | Preview | Path |
| :--- | :---: | :--- |
| **Primary Emblem** | <img src="docs/logo/truncgil-hackathon.png" width="72" alt="Emblem" /> | `docs/logo/truncgil-hackathon.png` |
| **Wordmark** | <img src="docs/logo/truncgil-hackathon-fonttype.png" width="180" alt="Wordmark" /> | `docs/logo/truncgil-hackathon-fonttype.png` |
| **Mascots** | <img src="docs/logo/hackathon-maskod.png" width="96" alt="Mascots" /> | `docs/logo/hackathon-maskod.png` |

---

## Project Team

- **Arda Kaan KAYSERLİOĞLU** ([@kaankysr](https://github.com/kaankysr)) — Backend Developer

## Contribution Guidelines

1. Track all tasks via **Issues** and create a dedicated `feature/...` branch for each change.
2. Never push directly to `main`; submit a **Pull Request** for peer Code Review.
3. Refer to [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) for the complete PRD, functional requirements, and definition of done.

---

<div align="center">
  <img src="docs/logo/hackathon-maskod.png" alt="Truncgil Hackathon Mascots" width="160" />
  <br />
  <sub>Built with <strong>truncgil-uxigl</strong> by <strong>Trunçgil Teknoloji</strong> · <a href="https://hackathon.truncgil.com">hackathon.truncgil.com</a></sub>
</div>
