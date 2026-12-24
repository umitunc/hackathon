# Truncgil Hackathon Yönetim Sistemi — Katkı & Uygulama Planı



## 1. Bağımlılık Sırasına Göre Katkı Planı

Ekip bağımlılıklarını doğru yansıtmak için öncelik sırası şu şekildedir:



1. **Sprint 1 — Çekirdek Şema & Ortam (Hafta 1–2):**

  - `github_repositories`, `repo_commits`, `repo_releases`, `hackathon_mentors`, `teams` ve `submissions` tablolarının migration, index ve unique kısıtlamalarının hazırlanması.

  - Docker (Laravel 12, MySQL 8, Redis) ortamının ayağa kaldırılması ve CI pipeline (PHPStan, Pint, PHPUnit) kurulumu.

2. **Sprint 2 — 1:1 Mentör Kontenjan Kilidi (`FR-05`) (Hafta 3–4):**

  - `MentorCapacityGuard` servisi ile `accepted_teams <= approved_mentors` kuralının eşzamanlılık güvenli (race-condition safe) uygulanması.

  - Kontenjan dolduğunda başvuruların otomatik `waitlisted` durumuna alınması.

3. **Sprint 3 — GitHub Webhook, Cutoff Kilidi & Snapshot (`FR-07`, `FR-08`) (Hafta 5–6):**

  - Güvenli ve idempotent webhook alıcısı, Redis Queue tabanlı commit/release senkronizasyonu.

  - `CommitDeadlineValidator` ve `ReleaseCutoffLockService` ile `ends_at` cutoff kontrolü ve `submissions` tablosunda değişmez (immutable) snapshot kilitleme.

4. **Sprint 4 — Jüri COI Bağlantısı & Test/Kalite (`FR-09`) (Hafta 7–8):**

  - `FR-05` kapsamında mentör-takım eşleşmesinin, `FR-09` (Jüri Kabul & COI) ve Sprint 4 puanlama akışına bağlanması (mentörün kendi takımını puanlamasını engelleyen otomatik COI kontrolü).

  - Opsiyonel Frontend desteği: `src/features/github-tracker` ve `src/features/transparency` altında 250–300 satır sınırına uygun UXIGL/React bileşenleri.



---



## 2. Veri Akışı (Mermaid)



```mermaid

flowchart TD

   GH["GitHub Webhook (Push / Release)"] --> SIG["HMAC-SHA256 Doğrulama (hash_equals)"]

   SIG --> IDEM["X-GitHub-Delivery UUID Kontrolü (Idempotency)"]

   IDEM --> Q["Redis Queue Job (Asenkron İşleme)"]

   Q --> UTC["Zaman Normalizasyonu (UTC)"]

   UTC --> VAL["CommitDeadlineValidator (committed_at & pushed_at <= ends_at)"]

    VAL -->|Geçerli| SAVE["repo_commits / repo_releases (is_valid=true)"]

    VAL -->|Geçersiz / Backdated| INV["repo_commits / repo_releases (is_valid=false)"]

    SAVE --> LOCK["ends_at Anında ReleaseCutoffLockService"]

    LOCK --> SNAP["submissions (Immutable Snapshot: sha, tag, locked_at)"]

    SNAP --> JURY["Jüri Puanlama (FR-09 COI Kontrollü)"]

```



---



## 3. Çekirdek Veritabanı Şema Özeti



| Tablo | Kritik Alanlar | Index / Unique Kısıtlamaları |

| :--- | :--- | :--- |

| `hackathon_mentors` | `hackathon_id`, `user_id`, `status` | `UNIQUE(hackathon_id, user_id)` |

| `teams` | `hackathon_id`, `name`, `mentor_id`, `status` | `UNIQUE(hackathon_id, mentor_id)` (1:1 kilit) |

| `github_repositories` | `team_id`, `repo_url`, `default_branch`, `webhook_secret_hash` | `UNIQUE(team_id)` |

| `repo_commits` | `repository_id`, `commit_sha`, `committed_at_utc`, `pushed_at_utc`, `received_at_utc`, `is_valid_before_deadline` | `UNIQUE(repository_id, commit_sha)`, `INDEX(repository_id, committed_at_utc)` |

| `repo_releases` | `repository_id`, `tag_name`, `target_commit_sha`, `published_at_utc`, `is_valid_before_deadline` | `UNIQUE(repository_id, tag_name)` |

| `submissions` | `team_id`, `hackathon_id`, `locked_commit_sha`, `locked_release_tag`, `locked_at_utc`, `is_locked` | `UNIQUE(hackathon_id, team_id)` |

| `webhook_deliveries` | `delivery_id`, `event_type`, `received_at_utc`, `processed_at_utc` | `UNIQUE(delivery_id)` |

---



## 4. Önerilen Mimari Yaklaşım (Clean Architecture + SOLID)

- **Domain (`app/Domain/`):** `CommitValidityStatus`, `ApplicationStatus` enum'ları, `HackathonWindow` Value Object'i ve `GitProviderInterface` / `ReleaseValidatorInterface` arayüzleri. Dış kütüphanelere (Eloquent, GitHub SDK) bağımlı değildir.

- **Application (`app/Application/`):** `SyncRepositoryCommitsAction` ve `LockHackathonSubmissionsAction` use-case sınıfları.

- **Infrastructure (`app/Infrastructure/`):** GitHub API/Webhook adaptörü, Redis Queue/Idempotency deposu ve Eloquent repository implementasyonları.

- **SOLID & Modülerlik:** `CommitDeadlineValidator` yalnızca tarih kontrolü, `ReleaseCutoffLockService` yalnızca snapshot kilitleme, `MentorCapacityGuard` yalnızca 1:1 kapasite kontrolü yapar (dosya başı maks. 250–300 satır).



---



## 5. Kritik Mimari Kararlar & Edge-Case Yönetimi



### 5.1. `ends_at` Cutoff Güvenilirliği ve Backdating (Sahte Tarih) Engeli

- Geliştirici yerel saatini geri alarak eski tarihli `committed_at` üretebileceği için yalnızca `committed_at <= ends_at` kontrolüne güvenilmez.

- **Çapraz Kontrol:** `committed_at <= ends_at && pushed_at <= ends_at && received_at <= ends_at` şartının tamamı aranır.

- **Zaman Standardı:** Veritabanına yazılan ve karşılaştırılan tüm tarih/saat alanları **UTC** olarak normalize edilir (`HackathonWindow` Value Object'i içinde).



### 5.2. Force-Push / Rebase / Branch Silme Koruması

- `repo_commits` tablosu **append-only** (ekle-only) mantığıyla tutulur; force-push veya branch silme webhook'ları mevcut kayıtları silmez.

- `ends_at` anı geldiğinde `ReleaseCutoffLockService`, son geçerli `commit_sha` ve `release_tag` bilgilerini `submissions` tablosuna **`is_locked = true`** olarak kopyalar. Jüri puanlaması her zaman bu değişmez snapshot üzerinden yapılır.



### 5.3. `MentorCapacityGuard` Eşzamanlılık (Race Condition) Çözümü

- Kabul ve eşleştirme işlemi **`DB::transaction()`** içinde yürütülür.

- İlgili `hackathon_mentors` satırı **`lockForUpdate()`** (pessimistic locking) ile kilitlenir.

- Son güvenlik katmanı olarak veritabanındaki `UNIQUE(hackathon_id, mentor_id)` ve `UNIQUE(hackathon_id, assigned_team_id)` kısıtlamaları çift atamayı kesin olarak engeller.



### 5.4. Webhook Güvenliği & Idempotency

- **İmza Doğrulama:** `X-Hub-Signature-256` başlığı HMAC-SHA256 ile doğrulanır ve timing attack riskine karşı **`hash_equals()`** kullanılır.

- **Replay / Duplicate Engeli:** `X-GitHub-Delivery` UUID değeri kalıcı olarak veritabanında (`webhook_deliveries` tablosu, `delivery_id UNIQUE`) saklanır; hızlı kontrol için Redis + DB kombinasyonu kullanılır. Aynı UUID tekrar gelirse istek işlenmeden `200 OK` döndürülür.

- **Asenkron İşleme:** Ağır GitHub API senkronizasyonları webhook yanıt süresini bloklamamak için **Redis Queue Job**'a devredilir; controller anında `202 Accepted` döner.



### 5.5. COI (Çıkar Çatışması) Entegrasyonu (`FR-05` ↔ `FR-09`)

- `teams.mentor_id` ile `jury_assignments.jury_user_id` eşleştiğinde sistem otomatik COI bayrağı üretir ve Sprint 4 puanlama ekranında (`EvaluateSubmissionAction`) mentörün kendi takımına puan vermesini engeller.



---



## 6. Test Stratejisi (Hedef: Domain/Application ≥ %80)

- **Cutoff Sınır Testleri:** `ends_at - 1s` (geçerli), `tam ends_at` (geçerli), `ends_at + 1s` (`invalid`).

- **Backdating Testi:** `committed_at < ends_at` ama `pushed_at > ends_at` olan commit'in `invalid` işaretlenmesi.

- **Timezone Testi:** `UTC+3` (İstanbul) girilen etkinlik saatlerinin `UTC`'ye doğru çevrilip karşılaştırılması.

- **Eşzamanlılık Testi:** Son 1 boş mentör varken iki paralel kabul isteğinden yalnızca birinin `accepted`, diğerinin `waitlisted` olması.

- **Webhook Güvenlik Testi:** Geçersiz imza (`401/403`), tekrar eden `X-GitHub-Delivery` UUID (idempotent atlama).

- **Snapshot Bütünlüğü:** Cutoff sonrası force-push simülasyonunda `submissions.locked_commit_sha` değerinin değişmemesi.

