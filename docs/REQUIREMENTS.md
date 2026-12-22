# Truncgil Hackathon Yönetim Sistemi (`hackathon.truncgil.com`) — Proje Gereksinim Kılavuzu (PRD)

## 1. Yönetici Özeti & Problem Tanımı

Truncgil, 2027 yılından itibaren hem **fiziksel** hem de **remote (uzaktan)** formatta düzenli ulusal ve tematik hackathon etkinlikleri (Yapay Zeka, Sağlık Teknolojileri, Eğitim, Açık Kaynak vb.) düzenlemeyi planlamaktadır. Ancak hackathon süreçleri dağınık araçlarla (Google Forms, Excel, manuel Discord takibi, statik duyuru sayfaları) yürütüldüğünde; katılımcı aktifliği ölçülemez, son teslim tarihinden sonra yapılan gizli kod değişiklikleri denetlenemez, kabul/puanlama kriterleri şeffaf biçimde paylaşılamaz ve yüksek operasyonel yük oluşur.

Bu proje, **`hackathon.truncgil.com`** alan adı altında çalışacak, tüm arayüzlerinde **UXIGL** tasarım sistemini kullanan uçtan uca bir **Hackathon Yönetim Sistemi** geliştirmeyi hedefler. Platform; kesin **başlangıç ve bitiş tarihlerine** bağlı olarak fiziksel ve remote hackathon'ları yönetir, **her katılımcı/takım için 1:1 mentör zorunluluğu ve onaylı mentör sayısı kadar takım kabulü** kuralını uygular, etkinlik süresince **WebSocket tabanlı canlı oturum/aktiflik izleme** sağlar, her ekip/kişi için **GitHub repo zorunluluğu** ile Intern App benzeri commit/release takibi yapar (bitiş saatinden sonraki commit ve release'leri geçersiz sayar), düzenlenebilir **Anayasal Kabul & Jüri Puanlama Rubriği** sunar ve tüm süreci puanlama kırılımlarıyla birlikte **landing page'de şeffaf biçimde yayınlar**.

---

## 2. Hedef Kitle & Değer Önerisi

- **Etkinlik Organizatörleri (Adminler):** 2027+ fiziksel, remote veya hibrit hackathon'ları kod yazmadan yayına alabilir; anayasal kabul/puanlama şablonunu her hackathon veya proje bazında özelleştirebilir, WebSocket üzerinden katılımcı aktifliğini ve GitHub commit akışını canlı izleyebilir.
- **Katılımcılar & Takımlar:** UXIGL arayüzü üzerinden etkinlik detaylarını, canlı mentör/takım kontenjanını, anayasal kuralları ve rubriği şeffaf biçimde görür; takım kurup GitHub reposunu bağlar, kendisine atanan mentörle süreci yürütür, oturum aktiflik uygulaması üzerinden katılımını doğrular ve hackathon bitiş saatinden önce çıkardığı son commit/release ile projesini otomatik teslim eder.
- **Mentörler:** Davet veya başvuru yoluyla onaylanır; 1:1 eşleştirildiği takım/katılımcının hackathon boyunca WebSocket aktifliğini, GitHub commit/release ilerlemesini takip eder ve mentörlük/check-in notları girer.
- **Jüri Üyeleri:** Davet veya başvuru yoluyla kabul edilir; yalnızca hackathon bitiş saatinden önceki geçerli commit ve release snapshot'ını görerek özelleştirilmiş rubrik üzerinden adil puanlama ve geri bildirim yapar.
- **Topluluk & Sponsorlar:** Tüm hackathon sürecini, kabul kriterlerini, rubrik ağırlıklarını, geçerli release hash'lerini ve şeffaf jüri puan kırılımlarını doğrudan `hackathon.truncgil.com` landing page'inden inceleyebilir.

---

## 3. MVP Kapsamı (8 Hafta)

### Kapsam İçi (In Scope)
- [ ] **UXIGL Tasarım Sistemi Uyumu:** Landing page, katılımcı/takım paneli, canlı oturum izleme ekranı, jüri ve admin panellerinin tamamının **UXIGL** ([https://uxigl.truncgil.com/](https://uxigl.truncgil.com/)) tasarım dili, bileşen ve stil standartlarıyla geliştirilmesi
- [ ] **Fiziksel & Remote Hackathon + Kesin Zaman Penceresi:** Her hackathon için katılım modu (`physical`, `remote`, `hybrid`), lokasyon/salon veya online oda bilgisi ve kesin `starts_at` – `ends_at` (timezone uyumlu) tarih-saat aralığı
- [ ] **Dinamik Landing Page & Tam Şeffaflık Vitrini:** Hero, geri sayım, konular (tracks), ödül havuzu, takvim, sponsorlar, SSS ve **herkese açık Şeffaflık Panosu** (anayasal kurallar, aktif rubrik ve ağırlıklar, geçerli commit/release özeti, yayınlanan jüri puan kırılımları ve sıralama)
- [ ] **Anayasal Kabul & Jüri Puanlama Şablonu:** Platform genelinde düzenlenebilir varsayılan kabul kriterleri ve jüri rubrik anayasası; yeni hackathon veya belirli proje/track açıldığında bu anayasadan kopyalanıp proje bazında düzenlenebilmesi (override/versioning)
- [ ] **Başvuru, Takım Kurma, 1:1 Mentör Kontenjan Kilidi & Ön Eleme:** Bireysel/takım başvurusu, davet koduyla takım oluşturma, **onaylı mentör sayısı kadar takım kabul edilebilmesi (`accepted_teams <= approved_mentors`)**, her kabul edilen takıma/bireysel katılımcıya zorunlu 1 mentör atanması, kontenjan dolduğunda başvuruların otomatik `waitlisted` (yedek) sırasına alınması, mentör panelinden takım aktiflik/commit takibi, otomatik e-posta bildirimi ve fiziksel etkinlikler için QR check-in
- [ ] **WebSocket Canlı Oturum & Aktiflik İzleme Uygulaması:** Hackathon başlangıç–bitiş süresi boyunca çalışan WebSocket (Laravel Reverb) presence & heartbeat istemcisi; katılımcı/takım bazlı `online` / `active` / `idle` / `offline` durumu, toplam aktif süre, oturum kesinti logları ve canlı aktiflik panosu
- [ ] **GitHub Repo Zorunluluğu, Commit İzleme & Bitiş Kilidi (Hard Cutoff):** Her ekip/birey için zorunlu GitHub repo kaydı; Intern App tarzı commit & katkıda bulunan (contributor) zaman çizelgesi; **son geçerli commit ve son geçerli GitHub Release** tarihinin `ends_at` anından önce olması kuralı; `ends_at` sonrası tüm commit ve release'lerin otomatik **`invalid` (geçersiz)** işaretlenmesi
- [ ] **Jüri Kabul, Atama & Rubrik Puanlama:** Jüri başvuru/davet ve admin onay akışı, çıkar çatışması (COI) bildirimi, yalnızca geçerli cutoff commit/release'i üzerinden ağırlıklı rubrik puanlama ve yorum kaydı
- [ ] **Kazananlar, Ödüller & Doğrulanabilir Sertifika:** Ağırlıklı skorların hesaplanması, şeffaf sonuçların landing page'de yayınlanması ve doğrulama kodlu PDF sertifika (`/verify/{code}`)

### Kapsam Dışı (Out of Scope — v2)
- Ekran görüntüsü/kamera kaydı yapan invaziv gözetim (proctoring) sistemleri (MVP yalnızca WebSocket oturum/aktiflik heartbeat ve GitHub commit/release sinyallerini izler)
- Otomatik banka/IBAN üzerinden nakdi ödül ödeme entegrasyonu
- Masaüstü/mobil native (Electron/iOS/Android) uygulama derlemeleri (MVP PWA/responsive UXIGL web uygulaması üzerinden WebSocket oturum takibi yapar)
- Çoklu dil (i18n) desteği (MVP Türkçe; metin katmanı i18n'e hazır yapılandırılır)

---

## 4. Fonksiyonel Gereksinimler

| Kod | Modül | Açıklama | Öncelik |
| :--- | :--- | :--- | :--- |
| FR-01 | Etkinlik & Mod Yönetimi | Admin `physical`, `remote` veya `hybrid` modda, kesin `starts_at` ve `ends_at` zamanlı hackathon'lar oluşturabilmeli; lokasyon/online link, takvim, konu (track), ödül ve sponsorları yönetebilmelidir. | Yüksek |
| FR-02 | UXIGL Landing & Şeffaflık | `hackathon.truncgil.com` frontend'i [UXIGL (https://uxigl.truncgil.com/)](https://uxigl.truncgil.com/) tasarım sistemiyle geliştirilmeli; etkinlik bilgilerine ek olarak anayasal kabul kriterlerini, rubrik ağırlıklarını, geçerli proje teslim durumunu ve jüri puan kırılımlarını şeffaf biçimde yayınlamalıdır. | Yüksek |
| FR-03 | Anayasal Liste & Özelleştirme | Genel kabul ve jüri puanlama anayasası admin panelinden düzenlenebilmeli; her hackathon veya proje/track bu anayasayı miras alıp kendine özel kriter ve ağırlıklarla güncelleyebilmelidir. | Yüksek |
| FR-04 | Başvuru, Takım & Ön Eleme | Katılımcılar bireysel veya takım halinde başvurabilmeli; admin anayasal kabul listesine göre ön eleme yapıp Kabul/Yedek/Ret verebilmeli, fiziksel katılımcılara QR check-in üretebilmelidir. | Yüksek |
| FR-05 | 1:1 Mentör & Kontenjan Kilidi | Her katılımcının/takımın 1 mentörü olmak zorundadır; bir hackathon'a kabul edilebilecek maksimum takım sayısı onaylı mentör sayısını aşamaz. Mentör doluluk oranı landing page'de canlı gösterilir; mentör aynı zamanda jüri ise kendi takımını puanlayamaz (otomatik COI). | Yüksek |
| FR-06 | WebSocket Oturum İzleme | Hackathon `starts_at`–`ends_at` aralığında katılımcıların aktifliğini WebSocket heartbeat/presence ile ölçen takip uygulaması çalışmalı; aktif/boşta/çevrimdışı süreleri canlı kaydedilip raporlanmalıdır. | Yüksek |
| FR-07 | GitHub Repo & Commit Takibi | Her takım/birey bir GitHub reposu tanımlamak zorundadır; sistem Intern App benzeri şekilde commit geçmişini, katkıcı dağılımını ve release'leri Webhook/API ile çekip saklamalıdır. | Yüksek |
| FR-08 | Bitiş Zamanı Cutoff Kilidi | Proje teslimi `ends_at` anına kadar olan son geçerli commit ve son geçerli release üzerinden otomatik kilitlenmeli; `ends_at` sonrası gelen commit ve release'ler kesinlikle `invalid` işaretlenip puanlama dışı bırakılmalıdır. | Yüksek |
| FR-09 | Jüri Kabul & COI | Jüri adayları başvurabilmeli veya davet linkiyle çağrılabilmeli; onaylanan jüriler ilgili track/projelere atanmalı ve çıkar çatışması (COI) bildirebilmelidir. | Yüksek |
| FR-10 | Şeffaf Rubrik Puanlama | Jüriler projeleri geçerli cutoff commit/release üzerinden özelleştirilmiş rubrikle puanlamalı; ağırlıklı skorlar ve şeffaf kriter kırılımları admin onayıyla landing page'de yayınlanmalıdır. | Yüksek |
| FR-11 | Ödül & Sertifika | Kazananlar ve ödül dağılımı ilan edilmeli; katılımcı, dereceye girenler, mentörler ve jüriler için benzersiz doğrulama kodlu PDF sertifika üretilmelidir. | Orta |

---

## 5. Teknik Mimari & Veri Akışı

### 5.1. Sistem Mimarisi (Dikey Katmanlı Akış)

```mermaid
flowchart TD
    Client["UXIGL Web & Canlı Oturum İzleyici"]
    Proxy["Nginx Reverse Proxy (HTTPS / WSS)"]
    API["Laravel 12 REST API + Reverb WS"]
    Auth["Sanctum Auth & RBAC"]

    subgraph Core["Uygulama & İş Mantığı Servisleri"]
        direction TB
        S1["Etkinlik, Anayasa & Şeffaflık"]
        S2["1:1 Mentör & Takım Kontenjanı"]
        S3["WebSocket Aktiflik İzleyici"]
        S4["GitHub Commit / Release Cutoff"]
        S5["Jüri Kabul & Rubrik Puanlama"]
        S1 ~~~ S2 ~~~ S3 ~~~ S4 ~~~ S5
    end

    DB[("MySQL 8")]
    Redis[("Redis Queue & Pub/Sub")]
    Ext["GitHub API & Webhooks"]

    Client --> Proxy
    Proxy --> API
    API --> Auth
    Auth --> Core
    Core --> DB
    Core --> Redis
    Redis --> Ext
```

### 5.2. Uçtan Uca Hackathon, Canlı Oturum & GitHub Cutoff Akışı

```mermaid
flowchart TD
    S1["1. Etkinlik & Anayasa Kurulumu (Fiziksel/Remote, starts_at - ends_at, Rubrik)"]
    S2["2. UXIGL Landing Page Yayını (Konular, Ödüller, Anayasa & Şeffaf Rubrik)"]
    S3["3. Başvuru, Takım Kurma & Zorunlu GitHub Repo Kaydı"]
    S4["4. Ön Eleme, 1:1 Mentör Kontenjan Kilidi (Takım <= Mentör) & Jüri Kabul"]
    S5["5. Hackathon Başlangıcı (starts_at) -> WebSocket Aktiflik İzleme & Commit Takibi"]
    S6["6. Bitiş Anı (ends_at) -> Son Geçerli Commit & Release Otomatik Kilitlenir"]
    S7["7. Sonraki Commit & Release Kayıtları Geçersiz (Invalid) İşaretlenir"]
    S8["8. Jüri Puanlaması (Yalnızca Geçerli Snapshot + Proje/Hackathon Rubriği)"]
    S9["9. Şeffaf Puanlama Kırılımı, Kazananlar & Sertifikaların Landing Page Yayını"]

    S1 --> S2
    S2 --> S3
    S3 --> S4
    S4 --> S5
    S5 --> S6
    S6 --> S7
    S7 --> S8
    S8 --> S9
```

### 5.3. Temel Veri Modeli & API Özeti

- **Ana Tablolar:** `users`, `hackathons` (`mode`, `starts_at`, `ends_at`, `location`, `meeting_url`), `hackathon_tracks`, `hackathon_prizes`, `constitution_templates`, `hackathon_constitutions` (proje/hackathon bazlı override), `hackathon_mentors` (`status`, `assigned_team_id` unique), `teams` (`mentor_id` unique per hackathon), `team_members`, `applications`, `github_repositories`, `repo_commits` (`committed_at`, `is_valid_before_deadline`), `repo_releases` (`tag_name`, `published_at`, `is_valid_before_deadline`), `activity_sessions`, `activity_heartbeats`, `submissions` (`locked_commit_sha`, `locked_release_tag`), `jury_applications`, `jury_assignments`, `rubric_criteria`, `evaluations`, `evaluation_scores`, `certificates`
- **Örnek API & WebSocket Uç Noktaları:**
  - `GET /api/v1/hackathons/{slug}` & `GET /api/v1/hackathons/{slug}/transparency` *(Public UXIGL landing & şeffaf anayasa/rubrik/puanlama verisi)*
  - `GET/PUT /api/v1/admin/constitution` & `PUT /api/v1/admin/hackathons/{id}/rubric` *(Genel anayasa ve proje/hackathon bazlı düzenleme)*
  - `POST /api/v1/teams/{id}/repository` & `POST /api/v1/webhooks/github` *(Repo bağlama, commit & release senkronizasyonu)*
  - `WSS /app/hackathon.{id}.presence` & `POST /api/v1/sessions/heartbeat` *(Canlı oturum aktiflik takibi)*
  - `POST /api/v1/jury/submissions/{id}/evaluate` *(Rubrik puanlama)*

---

## 6. Ekip Rolleri & Sprint Yol Haritası (8 Hafta)

| Sprint | Hafta | Odak & Teslimatlar |
| :--- | :--- | :--- |
| **Sprint 1** | Hafta 1–2 | Docker + Laravel Reverb + UXIGL proje kurulumu, Figma UXIGL tasarımları, veritabanı şeması, Auth/RBAC ve Fiziksel/Remote Hackathon CRUD |
| **Sprint 2** | Hafta 3–4 | UXIGL Dinamik Landing Page, Anayasal Kabul/Rubrik Şablon Yönetimi (global + override), Başvuru/Takım Kurma ve Admin Ön Eleme + QR Check-in |
| **Sprint 3** | Hafta 5–6 | WebSocket Canlı Oturum & Aktiflik İzleme Uygulaması + GitHub Repo zorunluluğu, Intern App tarzı Commit/Release takibi ve `ends_at` Cutoff Kilit Motoru |
| **Sprint 4** | Hafta 7–8 | Jüri Kabul & COI, Proje/Hackathon bazlı Rubrik Puanlama, Landing Page Şeffaf Sonuç/Puan Yayını, PDF Sertifika, E2E testler ve canlı demo |

---

## 7. Mimari İlkeler, Kod Kalitesi & Test Planı (Zorunlu)

### 7.1. SOLID Prensipleri (Projeye Özel Somut Uygulama)
- **Single Responsibility Principle (SRP):** Her iş kuralı tek sorumluluklu servis/action sınıfında yaşar: `MentorCapacityGuard` (yalnızca onaylı mentör sayısı kadar takım kabulü ve 1:1 eşleştirme), `CommitDeadlineValidator` (yalnızca `committed_at <= ends_at` kontrolü), `ReleaseCutoffLockService` (son geçerli release kilitleme), `ActivitySessionTracker` (WebSocket heartbeat/aktiflik hesaplama), `ConstitutionResolver` (global anayasa + proje override birleştirme).
- **Open/Closed Principle (OCP):** Puanlama motoru `ScoringStrategyInterface` ile, Git sağlayıcı entegrasyonu `GitProviderInterface` ile soyutlanır; mevcut kodu değiştirmeden yeni puanlama stratejisi veya yeni git sağlayıcısı eklenebilir.
- **Liskov Substitution Principle (LSP):** `WeightedAverageScoringStrategy` ve `TrimmedMeanScoringStrategy` sınıfları `ScoringStrategyInterface` sözleşmesini birebir yerine getirerek aynı `ScoreBreakdownDTO` çıktısını üretir.
- **Interface Segregation Principle (ISP):** Büyük servis arayüzleri yerine odaklanmış arayüzler tanımlanır (`CommitFetcherInterface`, `ReleaseValidatorInterface`, `HeartbeatStoreInterface`, `CertificateRendererInterface`).
- **Dependency Inversion Principle (DIP):** Application katmanı doğrudan GitHub SDK, Reverb veya PDF kütüphanesine değil Domain arayüzlerine bağımlıdır; somut sınıflar Laravel Service Provider'da bağlanır.

### 7.2. Clean Architecture Katmanları
- **Domain Katmanı (`app/Domain/`):** Enum'lar (`HackathonMode`, `ApplicationStatus`, `CommitValidityStatus`, `PresenceState`), Value Object'lar (`HackathonWindow`, `CommitTimestamp`, `RubricWeight`), saf cutoff/puanlama kuralları ve Repository/Provider arayüzleri.
- **Application Katmanı (`app/Application/`):** Use-case aksiyonları (`SyncRepositoryCommitsAction`, `LockHackathonSubmissionsAction`, `RecordSessionHeartbeatAction`, `EvaluateSubmissionAction`, `PublishTransparencyReportAction`).
- **Infrastructure Katmanı (`app/Infrastructure/`):** Eloquent modelleri, GitHub API/Webhook adaptörü, Laravel Reverb broadcast sürücüsü, Redis heartbeat deposu, Mail/Queue job'ları ve PDF üretici.
- **Presentation Katmanı (`app/Http/` & `frontend/src/features/`):** İnce Controller'lar, FormRequest'ler, API Resource'lar ve **UXIGL** tabanlı feature-based React bileşenleri.
- **Bağımlılık Kuralı:** `Presentation -> Application -> Domain <- Infrastructure`.

### 7.3. Modülerlik & Dosya Boyutu Kuralları
- **God-File Yasağı:** Hiçbir Controller, Service, Hook veya UXIGL/React bileşeni **250–300 satırı** aşmamalıdır.
- **Backend Modülerliği:** `Events`, `Constitution`, `Applications`, `Teams`, `RealtimeSessions`, `GitHubTracking`, `Jury`, `Scoring`, `Transparency`, `Certificates` klasörlerine ayrılır.
- **Frontend Feature-Based Yapı:** `src/features/landing`, `src/features/transparency`, `src/features/session-monitor`, `src/features/github-tracker`, `src/features/applications`, `src/features/jury`, `src/features/admin` klasörleri; tüm ortak görsel elemanlar **UXIGL** tema token'ları ve bileşenleri üzerine kurulur.

### 7.4. Test Stratejisi
- **Unit Testler (PHPUnit / Pest & Vitest):**
  - 1:1 Mentör kapasite kilidi testleri (`accepted_teams == approved_mentors` iken yeni kabulün engellenip `waitlisted` yapılması, mentör eklenince kontenjanın açılması ve mentör=jüri COI engeli).
  - `ends_at` öncesi/sonrası commit ve release cutoff sınır testleri (1 saniye önce geçerli, 1 saniye sonra `invalid`).
  - Global anayasa + proje/hackathon override rubrik ağırlık toplamı (%100 doğrulaması) ve skor hesaplama testleri.
  - WebSocket heartbeat aralıklarına göre `active` / `idle` / `offline` durum geçiş ve toplam aktif süre hesaplama testleri.
  - Hedef: Domain & Application katmanında **en az %80 kod kapsaması**.
- **Integration / Feature Testler (Laravel Feature Tests):** GitHub webhook imza doğrulaması ve commit/release ingest akışı, RBAC yetki sınırları, fiziksel/remote etkinlik kuralları, şeffaf landing endpoint'inin yalnızca yayınlanmış verileri döndürmesi.
- **End-to-End (E2E) Testler (Playwright):**
  1. Admin yeni bir remote/fiziksel hackathon ve proje bazlı rubrik oluşturur → UXIGL landing page'de anayasa ve rubrik şeffaf biçimde görünür.
  2. Takım başvurur, GitHub reposunu bağlar, oturum izleme ekranından aktif heartbeat gönderir; `ends_at` öncesi son commit/release kilitlenir, sonrası geçersiz işaretlenir; jüri puanlar ve şeffaf puan kırılımı landing page'de yayınlanır.
- **CI Kapısı:** GitHub Actions üzerinde PHPStan/Pint, TypeScript/ESLint, PHPUnit, Vitest ve Playwright E2E testleri yeşil olmadan PR merge edilmez.

---

## 8. Başarı Kriterleri (Definition of Done)

- [ ] Tüm frontend arayüzleri **UXIGL** ([https://uxigl.truncgil.com/](https://uxigl.truncgil.com/)) tasarım sistemi ile tutarlı, mobil uyumlu ve erişilebilir olarak geliştirilmiştir.
- [ ] Fiziksel & remote hackathon oluşturma, WebSocket canlı oturum/aktiflik izleme, GitHub repo commit/release `ends_at` cutoff kilidi ve düzenlenebilir anayasal rubrik eksiksiz çalışmaktadır.
- [ ] Tüm hackathon süreci, kabul kriterleri, rubrik ağırlıkları ve jüri puan kırılımları landing page'de şeffaf olarak yayınlanmaktadır.
- [ ] SOLID, Clean Architecture katman sınırları ve dosya boyutu kurallarına (maks. ~300 satır) uyulmuş, tüm PR'lar Code Review ve CI test kapılarından geçmiştir.
- [ ] 2027 örnek fiziksel/remote hackathon verisi ve sahte/gerçek bir test GitHub reposu ile uçtan uca çalışan canlı demo + 3-5 dakikalık tanıtım videosu teslim edilmiştir.