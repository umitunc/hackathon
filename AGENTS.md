# AGENTS.md — Truncgil Hackathon Mühendislik ve Geliştirici Anayasası

Bu dosya, **Truncgil Hackathon (`hackathon.truncgil.com`)** deposunda çalışan tüm geliştiriciler (stajyerler, mentorlar, çekirdek ekip) ve yapay zeka ajanları için **bağlayıcı mühendislik anayasasıdır**. Projede yapılan her tasarım, kodlama, refactoring, test ve commit işlemi bu kurallara uymak zorundadır.

---

## 1. Semantic & Atomic Commit Kuralları (Zorunlu)

Her mantıksal geliştirme adımı **tek bir amaca hizmet eden atomik bir commit** olarak kaydedilir. Birbirinden bağımsız değişiklikler (ör. dokümantasyon + yeni özellik + stil düzeltmesi) asla tek commit içinde birleştirilmez.

### Commit Mesaj Formatı (Conventional Commits)

```text
<type>(<scope>): <kısa, emir kipinde açıklama>
```

**İzin Verilen Tipler (`type`):**
- `feat`: Yeni kullanıcı özelliği veya yetenek
- `fix`: Hata düzeltmesi
- `refactor`: Davranışı değiştirmeyen mimari/kod iyileştirmesi
- `docs`: Dokümantasyon, PRD, mockup veya `AGENTS.md` güncellemeleri
- `style`: Yalnızca görsel/stil veya formatlama değişiklikleri
- `test`: Unit (Pest/PHPUnit/Vitest), integration veya Playwright E2E test ekleme/güncelleme
- `chore`: Bağımlılık, build, Vite/Docker/konfigürasyon işleri
- `perf`: Performans veya WebSocket/API optimizasyonu
- `ci`: CI/CD pipeline ve otomasyon değişiklikleri

**Örnek Semantic Atomic Commit'ler:**
- `feat(mentor): enforce 1:1 mentor capacity guard and auto-waitlist`
- `fix(cutoff): mark commits pushed after ends_at as invalid`
- `refactor(landing): extract reusable SwipeMarquee carousel component`
- `docs(governance): add AGENTS.md, CONTRIBUTING.md, and issue workflow`
- `test(rubric): add 100% total weight validation unit tests`

**Atomiklik Kuralları:**
1. Her commit tek başına derlenebilir (`tsc` / `vite build` / `phpstan` / testler yeşil) olmalıdır.
2. Her görev/alt-özellik tamamlandığında bekletilmeden atomik commit atılır.
3. Çalışma dalları `feature/<konu>`, `fix/<konu>` veya `docs/<konu>` formatında açılır; ekip akışında `main` dalına PR ve Code Review ile birleştirilir.

---

## 2. SOLID Prensipleri (Zorunlu)

Projede yazılan her PHP/Laravel sınıfı, TypeScript modülü, React bileşeni ve custom hook aşağıdaki 5 prensibe uymak zorundadır:

1. **Single Responsibility Principle (SRP):**
   - Her dosya, sınıf, hook ve bileşen **yalnızca tek bir sorumluluğa** sahip olmalıdır.
   - Örnek: `MentorCapacityGuard` (yalnızca `accepted_teams <= approved_mentors` ve 1:1 eşleştirme), `CommitDeadlineValidator` (yalnızca `committed_at <= ends_at`), `ReleaseCutoffLockService` (son geçerli release kilidi), `ActivitySessionTracker` (WebSocket heartbeat/aktiflik hesabı), `ConstitutionResolver` (global anayasa + proje override birleştirme), `BrowserThemeStorage`.
2. **Open/Closed Principle (OCP):**
   - Puanlama motoru `ScoringStrategyInterface` ile, Git sağlayıcı entegrasyonu `GitProviderInterface` ile soyutlanır; mevcut çekirdeği bozmadan yeni puanlama stratejisi veya yeni Git sağlayıcısı eklenebilir.
3. **Liskov Substitution Principle (LSP):**
   - Aynı arayüzü/portu uygulayan tüm sınıflar (ör. `WeightedAverageScoringStrategy`, `TrimmedMeanScoringStrategy`, `ThemeStoragePort`, `LandingContentRepository`) birbirinin yerine sorunsuz geçebilmeli ve aynı sözleşmeyi garanti etmelidir.
4. **Interface Segregation Principle (ISP):**
   - Monolitik arayüzler yazılmaz. Odaklı port arayüzleri tanımlanır: `CommitFetcherInterface`, `ReleaseValidatorInterface`, `HeartbeatStoreInterface`, `CertificateRendererInterface`, `ClipboardPort`, `ThemeStoragePort`.
5. **Dependency Inversion Principle (DIP):**
   - `Application` ve `Domain` katmanları doğrudan GitHub SDK, Laravel Reverb, Eloquent, `localStorage` veya PDF kütüphanesine değil soyut arayüzlere/portlara bağımlı olur. Somut bağlamalar Laravel Service Provider veya frontend DI konteynerinde (`infrastructure/di/`) yapılır.

---

## 3. Clean Architecture Katman Ayrımı (Zorunlu)

Bağımlılık yönü **her zaman dıştan içe doğrudur**:

```text
Presentation  ──▶  Application  ──▶  Domain  ◀──  Infrastructure
```

- **`domain/` (Çekirdek):** Enum'lar (`HackathonMode`, `ApplicationStatus`, `CommitValidityStatus`, `PresenceState`), Value Object'lar (`HackathonWindow`, `CommitTimestamp`, `RubricWeight`), saf cutoff/puanlama kuralları ve port arayüzleri. **Laravel, React, Reverb veya tarayıcı API'lerine kesinlikle bağımlı olamaz.**
- **`application/` (Kullanım Senaryoları):** Tek sorumluluklu `Action` / `UseCase` sınıfları (`SyncRepositoryCommitsAction`, `LockHackathonSubmissionsAction`, `RecordSessionHeartbeatAction`, `EvaluateSubmissionAction`, `PublishTransparencyReportAction`). Yalnızca `domain/` katmanını import eder.
- **`infrastructure/` (Adaptörler & DI):** Eloquent modelleri, GitHub API/Webhook adaptörü, Laravel Reverb broadcast sürücüsü, MySQL 8 / Redis heartbeat deposu, Mail/Queue job'ları, PDF üretici, tarayıcı storage/clipboard adaptörleri ve `di/container`.
- **`presentation/` (Arayüz & HTTP):** İnce Laravel Controller'lar, FormRequest'ler, API Resource'lar, ince React sayfa orchestrator'ları (`pages/`), modüler bileşenler (`components/`), custom hook'lar (`hooks/`) ve tasarım token/stilleri (`styles/`).

---

## 4. Modülerlik ve Maksimum 300 Satır Kuralı (Zorunlu)

- **Maksimum Dosya Boyutu:** Hiçbir kaynak kod veya stil dosyası (`.php`, `.ts`, `.tsx`, `.js`, `.jsx`, `.css`) **300 satırı aşamaz**.
- **God-File Yasağı:** 300 satır sınırına yaklaşan (~220+ satır) herhangi bir dosya vakit kaybetmeden alt bileşenlere, yardımcı fonksiyonlara, hook'lara veya modüler stil dosyalarına bölünür.
- **İnce Orchestrator Sayfalar:** `pages/` altındaki sayfa bileşenleri yalnızca katmanları ve alt bileşenleri birleştiren **~40–150 satırlık** ince orchestrator'lar olmalıdır; iş mantığı barındırmaz.
- **Feature-Based Modülerlik:** Backend modülleri `Events`, `Constitution`, `Applications`, `Teams`, `RealtimeSessions`, `GitHubTracking`, `Jury`, `Scoring`, `Transparency`, `Certificates` klasörlerine; frontend özellikleri `features/landing`, `features/transparency`, `features/session-monitor`, `features/github-tracker`, `features/applications`, `features/jury`, `features/admin` yapısına ayrılır.

---

## 5. Truncgil Hackathon Projesi Değişmez Kuralları

Bu kurallar [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) gereksinim kılavuzundan türetilmiştir ve esnetilemez:

1. **Standart Tasarım Kiti (`truncgil-uxigl`):** Tüm frontend arayüzlerinde (landing, katılımcı, canlı oturum, jüri, admin) kurum standardı **`truncgil-uxigl`** (`https://uxigl.truncgil.com`) kullanılır; rakip UI kütüphaneleri (MUI, Ant Design, Chakra UI vb.) eklenmez.
2. **1:1 Mentör Kontenjan Kilidi & COI:**
   - Bir hackathon'a kabul edilen takım sayısı onaylı mentör sayısını aşamaz (`accepted_teams <= approved_mentors`). Kontenjan dolduğunda başvurular otomatik `waitlisted` sırasına alınır.
   - Bir mentör aynı etkinlikte jüri üyesiyse kendi 1:1 takımını puanlaması sistem tarafından otomatik engellenir (COI).
3. **`ends_at` Hard Cutoff Kilidi:**
   - Proje teslimi `ends_at` anına kadar olan son geçerli commit ve GitHub Release üzerinden kilitlenir.
   - `ends_at` anından sonra gelen tüm commit ve release kayıtları istisnasız **`invalid`** işaretlenip puanlama dışı bırakılır.
4. **İnvaziv Gözetim (Proctoring) Yasağı:**
   - Kamera kaydı veya ekran görüntüsü alan gözetim sistemleri kesinlikle geliştirilmez. Aktiflik yalnızca **Laravel Reverb WebSocket** presence/heartbeat ve GitHub commit/release sinyalleriyle ölçülür.
5. **Sıfır İstemci Sırrı & Webhook İmza Doğrulaması:**
   - GitHub Webhook secret, API anahtarları ve Reverb secret bilgileri yalnızca backend ortamında bulunur; frontend derlemesine (`dist/`) asla sızmaz.
   - Tüm GitHub webhook istekleri HMAC imza doğrulamasından geçirilmelidir.
6. **Test & CI Kapısı:**
   - Domain & Application katmanlarında **≥ %80 birim test kapsaması** hedeflenir.
   - PHPStan/Pint, TypeScript/ESLint, PHPUnit/Pest, Vitest ve Playwright E2E testleri yeşil olmadan PR merge edilmez.

---

## 6. Code Review İletişim ve Yönetici Üslubu (Zorunlu)

Bu depodaki tüm PR code review yorumları (insan veya yapay zeka ajanı fark etmeksizin) **destekleyici, motive edici, içten ve yapıcı bir yönetici/mentor üslubuyla** yazılır:

1. **İsimle Hitap Et:** PR sahibine mutlaka **kendi adıyla** (GitHub profil/gerçek adı, örn. *"Eline sağlık Arda"*) hitap ederek başla.
2. **Emeği Takdir Et ve Motive Et:** Teknik değerlendirmeye geçmeden önce ve kapanışta içten bir şekilde teşekkür et (*"Eline sağlık"*, *"Harikasın"*, *"Çok temiz düşünmüşsün"* vb.) ve özellikle iyi yapılan noktaları öne çıkar.
3. **Yapıcı ve Geliştirici Dil:** Eksik veya iyileştirme gereken noktaları asla yargılayıcı/robotik bir dille değil; yol gösterici, ekip ruhunu güçlendiren ve birlikte daha iyisini hedefleyen bir mentor tonuyla aktar.
4. **Netlikten Ödün Verme:** Samimi ve sıcak üslup, teknik titizliği azaltmaz; `🔴 [blocking]`, `🟡 [important]`, `🟢 [nit]`, `💡 [suggestion]`, `🎉 [praise]` etiketleri ve somut çözüm önerileri aynı netlikle korunur.
