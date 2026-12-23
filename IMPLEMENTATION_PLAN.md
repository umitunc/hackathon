\# Truncgil Hackathon Yönetim Sistemi — Katkı \& Uygulama Planı



\## 1. Bağımlılık Sırasına Göre Katkı Planı

Ekip bağımlılıklarını doğru yansıtmak için öncelik sırası şu şekildedir:



1\. \*\*Sprint 1 — Çekirdek Şema \& Ortam (Hafta 1–2):\*\*

&#x20;  - `github\_repositories`, `repo\_commits`, `repo\_releases`, `hackathon\_mentors`, `teams` ve `submissions` tablolarının migration, index ve unique kısıtlamalarının hazırlanması.

&#x20;  - Docker (Laravel 12, MySQL 8, Redis) ortamının ayağa kaldırılması ve CI pipeline (PHPStan, Pint, PHPUnit) kurulumu.

2\. \*\*Sprint 2 — 1:1 Mentör Kontenjan Kilidi (`FR-05`) (Hafta 3–4):\*\*

&#x20;  - `MentorCapacityGuard` servisi ile `accepted\_teams <= approved\_mentors` kuralının eşzamanlılık güvenli (race-condition safe) uygulanması.

&#x20;  - Kontenjan dolduğunda başvuruların otomatik `waitlisted` durumuna alınması.

3\. \*\*Sprint 3 — GitHub Webhook, Cutoff Kilidi \& Snapshot (`FR-07`, `FR-08`) (Hafta 5–6):\*\*

&#x20;  - Güvenli ve idempotent webhook alıcısı, Redis Queue tabanlı commit/release senkronizasyonu.

&#x20;  - `CommitDeadlineValidator` ve `ReleaseCutoffLockService` ile `ends\_at` cutoff kontrolü ve `submissions` tablosunda değişmez (immutable) snapshot kilitleme.

4\. \*\*Sprint 4 — Jüri COI Bağlantısı \& Test/Kalite (`FR-09`) (Hafta 7–8):\*\*

&#x20;  - `FR-05` kapsamında mentör-takım eşleşmesinin, `FR-09` (Jüri Kabul \& COI) ve Sprint 4 puanlama akışına bağlanması (mentörün kendi takımını puanlamasını engelleyen otomatik COI kontrolü).

&#x20;  - Opsiyonel Frontend desteği: `src/features/github-tracker` ve `src/features/transparency` altında 250–300 satır sınırına uygun UXIGL/React bileşenleri.



\---



\## 2. Veri Akışı (Mermaid)



```mermaid

flowchart TD

&#x20;   GH\["GitHub Webhook (Push / Release)"] --> SIG\["HMAC-SHA256 Doğrulama (hash\_equals)"]

&#x20;   SIG --> IDEM\["X-GitHub-Delivery UUID Kontrolü (Idempotency)"]

&#x20;   IDEM --> Q\["Redis Queue Job (Asenkron İşleme)"]

&#x20;   Q --> UTC\["Zaman Normalizasyonu (UTC)"]

&#x20;   UTC --> VAL\["CommitDeadlineValidator (committed\_at \& pushed\_at <= ends\_at)"]

&#x20;   VAL -->|Geçerli| SAVE\["repo\_commits / repo\_releases (is\_valid=true)"]

&#x20;   VAL -->|Geçersiz / Backdated| INV\["repo\_commits / repo\_releases (is\_valid=false)"]

&#x20;   SAVE --> LOCK\["ends\_at Anında ReleaseCutoffLockService"]

&#x20;   LOCK --> SNAP\["submissions (Immutable Snapshot: sha, tag, locked\_at)"]

&#x20;   SNAP --> JURY\["Jüri Puanlama (FR-09 COI Kontrollü)"]

```



\---



\## 3. Çekirdek Veritabanı Şema Özeti



| Tablo | Kritik Alanlar | Index / Unique Kısıtlamaları |

| :--- | :--- | :--- |

| `hackathon\_mentors` | `hackathon\_id`, `user\_id`, `status`, `assigned\_team\_id` | `UNIQUE(hackathon\_id, assigned\_team\_id)` |

| `teams` | `hackathon\_id`, `name`, `mentor\_id`, `status` | `UNIQUE(hackathon\_id, mentor\_id)` (1:1 kilit) |

| `github\_repositories` | `team\_id`, `repo\_url`, `default\_branch`, `webhook\_secret\_hash` | `UNIQUE(team\_id)` |

| `repo\_commits` | `repository\_id`, `commit\_sha`, `committed\_at\_utc`, `pushed\_at\_utc`, `received\_at\_utc`, `is\_valid\_before\_deadline` | `UNIQUE(repository\_id, commit\_sha)`, `INDEX(repository\_id, committed\_at\_utc)` |

| `repo\_releases` | `repository\_id`, `tag\_name`, `target\_commit\_sha`, `published\_at\_utc`, `is\_valid\_before\_deadline` | `UNIQUE(repository\_id, tag\_name)` |

| `submissions` | `team\_id`, `hackathon\_id`, `locked\_commit\_sha`, `locked\_release\_tag`, `locked\_at\_utc`, `is\_locked` | `UNIQUE(hackathon\_id, team\_id)` |



\---



\## 4. Önerilen Mimari Yaklaşım (Clean Architecture + SOLID)

\- \*\*Domain (`app/Domain/`):\*\* `CommitValidityStatus`, `ApplicationStatus` enum'ları, `HackathonWindow` Value Object'i ve `GitProviderInterface` / `ReleaseValidatorInterface` arayüzleri. Dış kütüphanelere (Eloquent, GitHub SDK) bağımlı değildir.

\- \*\*Application (`app/Application/`):\*\* `SyncRepositoryCommitsAction` ve `LockHackathonSubmissionsAction` use-case sınıfları.

\- \*\*Infrastructure (`app/Infrastructure/`):\*\* GitHub API/Webhook adaptörü, Redis Queue/Idempotency deposu ve Eloquent repository implementasyonları.

\- \*\*SOLID \& Modülerlik:\*\* `CommitDeadlineValidator` yalnızca tarih kontrolü, `ReleaseCutoffLockService` yalnızca snapshot kilitleme, `MentorCapacityGuard` yalnızca 1:1 kapasite kontrolü yapar (dosya başı maks. 250–300 satır).



\---



\## 5. Kritik Mimari Kararlar \& Edge-Case Yönetimi



\### 5.1. `ends\_at` Cutoff Güvenilirliği ve Backdating (Sahte Tarih) Engeli

\- Geliştirici yerel saatini geri alarak eski tarihli `committed\_at` üretebileceği için yalnızca `committed\_at <= ends\_at` kontrolüne güvenilmez.

\- \*\*Çapraz Kontrol:\*\* `committed\_at <= ends\_at \&\& pushed\_at <= ends\_at \&\& received\_at <= ends\_at` şartının tamamı aranır.

\- \*\*Zaman Standardı:\*\* Veritabanına yazılan ve karşılaştırılan tüm tarih/saat alanları \*\*UTC\*\* olarak normalize edilir (`HackathonWindow` Value Object'i içinde).



\### 5.2. Force-Push / Rebase / Branch Silme Koruması

\- `repo\_commits` tablosu \*\*append-only\*\* (ekle-only) mantığıyla tutulur; force-push veya branch silme webhook'ları mevcut kayıtları silmez.

\- `ends\_at` anı geldiğinde `ReleaseCutoffLockService`, son geçerli `commit\_sha` ve `release\_tag` bilgilerini `submissions` tablosuna \*\*`is\_locked = true`\*\* olarak kopyalar. Jüri puanlaması her zaman bu değişmez snapshot üzerinden yapılır.



\### 5.3. `MentorCapacityGuard` Eşzamanlılık (Race Condition) Çözümü

\- Kabul ve eşleştirme işlemi \*\*`DB::transaction()`\*\* içinde yürütülür.

\- İlgili `hackathon\_mentors` satırı \*\*`lockForUpdate()`\*\* (pessimistic locking) ile kilitlenir.

\- Son güvenlik katmanı olarak veritabanındaki `UNIQUE(hackathon\_id, mentor\_id)` ve `UNIQUE(hackathon\_id, assigned\_team\_id)` kısıtlamaları çift atamayı kesin olarak engeller.



\### 5.4. Webhook Güvenliği \& Idempotency

\- \*\*İmza Doğrulama:\*\* `X-Hub-Signature-256` başlığı HMAC-SHA256 ile doğrulanır ve timing attack riskine karşı \*\*`hash\_equals()`\*\* kullanılır.

\- \*\*Replay / Duplicate Engeli:\*\* `X-GitHub-Delivery` UUID değeri Redis'te (TTL ile) saklanır; aynı UUID tekrar gelirse istek işlenmeden `200 OK` döndürülür.

\- \*\*Asenkron İşleme:\*\* Ağır GitHub API senkronizasyonları webhook yanıt süresini bloklamamak için \*\*Redis Queue Job\*\*'a devredilir; controller anında `202 Accepted` döner.



\### 5.5. COI (Çıkar Çatışması) Entegrasyonu (`FR-05` ↔ `FR-09`)

\- `teams.mentor\_id` ile `jury\_assignments.jury\_user\_id` eşleştiğinde sistem otomatik COI bayrağı üretir ve Sprint 4 puanlama ekranında (`EvaluateSubmissionAction`) mentörün kendi takımına puan vermesini engeller.



\---



\## 6. Test Stratejisi (Hedef: Domain/Application ≥ %80)

\- \*\*Cutoff Sınır Testleri:\*\* `ends\_at - 1s` (geçerli), `tam ends\_at` (geçerli), `ends\_at + 1s` (`invalid`).

\- \*\*Backdating Testi:\*\* `committed\_at < ends\_at` ama `pushed\_at > ends\_at` olan commit'in `invalid` işaretlenmesi.

\- \*\*Timezone Testi:\*\* `UTC+3` (İstanbul) girilen etkinlik saatlerinin `UTC`'ye doğru çevrilip karşılaştırılması.

\- \*\*Eşzamanlılık Testi:\*\* Son 1 boş mentör varken iki paralel kabul isteğinden yalnızca birinin `accepted`, diğerinin `waitlisted` olması.

\- \*\*Webhook Güvenlik Testi:\*\* Geçersiz imza (`401/403`), tekrar eden `X-GitHub-Delivery` UUID (idempotent atlama).

\- \*\*Snapshot Bütünlüğü:\*\* Cutoff sonrası force-push simülasyonunda `submissions.locked\_commit\_sha` değerinin değişmemesi.

