import type { LandingContent } from '@domain/entities/LandingContent';
import {
  PHYSICAL_API_SNIPPET,
  REMOTE_WS_SNIPPET,
  SHARED_QUICKSTART_COMMAND,
  SHARED_TECH_STACK,
  TRANSPARENCY_API_SNIPPET,
} from '@infrastructure/repositories/content.shared';

export const TR_CONTENT: LandingContent = {
  seo: {
    title: 'Truncgil Hackathon — Şeffaf, Canlı ve Adil Hackathon Yönetim Platformu',
    description:
      'Fiziksel, remote ve hibrit hackathon süreçleri için 1:1 mentör kontenjan kilidi, Laravel Reverb WebSocket canlı oturum takibi, GitHub ends_at cutoff motoru ve şeffaf jüri rubrik puanlaması.',
    ogLocale: 'tr_TR',
  },
  ui: {
    navShowcaseCta: 'Arayüzleri İncele',
    themeToLight: 'Açık temaya geç',
    themeToDark: 'Koyu temaya geç',
    heroTitleLead: 'Şeffaf, Canlı ve',
    heroTitleHighlight: 'Adil Hackathon Yönetimi',
    heroSubtitle:
      '2027+ fiziksel, remote ve hibrit hackathon’ları tek merkezden yönetin: 1:1 mentör kontenjan kilidi, WebSocket canlı aktiflik izleme, GitHub ends_at hard cutoff motoru ve herkese açık anayasal jüri rubriği.',
    heroPrimaryCta: 'Etkinlik Modlarını Keşfet',
    heroSecondaryCta: 'Uygulama Ekranlarını Gör',
    featuresHeading: {
      badge: 'Çekirdek Yetenekler',
      title: 'Dağınık Araçlara Son:',
      highlight: 'Uçtan Uca Denetlenebilir Süreç',
      subtitle:
        'Google Forms, Excel ve manuel takip yerine; her kuralın kod seviyesinde uygulandığı ve landing page’de şeffaf biçimde yayınlandığı UXIGL tabanlı hackathon motoru.',
    },
    modesHeading: {
      badge: 'Esnek Etkinlik Mimarisi',
      title: 'Fiziksel, Remote veya Hibrit —',
      highlight: 'Tek Anayasa, Tek API',
      subtitle:
        'Kesin başlangıç-bitiş zaman penceresiyle (starts_at – ends_at) salon QR check-in’inden uzaktan WebSocket aktiflik takibine kadar tüm formatları yönetin.',
    },
    galleryHeading: {
      badge: 'Uygulama Arayüzü Vitrini',
      title: 'UXIGL Liquid Glass ile',
      highlight: '5 Temel Uygulama Ekranı',
      subtitle:
        'Canlı komuta merkezinden GitHub cutoff kilidine, 1:1 mentör eşleştirmeden şeffaf sertifika doğrulamasına kadar tüm ekranları koyu ve açık tema uyumuyla inceleyin.',
    },
    galleryFullscreen: 'Tam Ekran',
    galleryClose: 'Kapat',
    architectureHeading: {
      badge: 'Clean Architecture & SOLID',
      title: 'Sürdürülebilir Mühendislik,',
      highlight: 'Katmanlı ve Test Edilebilir',
      subtitle:
        'Presentation -> Application -> Domain <- Infrastructure bağımlılık kuralı, tek sorumluluklu cutoff/kontenjan servisleri ve %80+ domain test kapsaması.',
    },
    faqHeading: {
      badge: 'Sıkça Sorulan Sorular',
      title: 'Anayasa, Cutoff ve',
      highlight: 'Şeffaflık Hakkında Merak Edilenler',
      subtitle:
        'Katılımcılar, mentörler, jüriler ve organizatörler için platformun temel kuralları ve teknik güvenceleri.',
    },
    copyLabel: 'Kopyala',
    copiedLabel: 'Kopyalandı',
    copyToastTitle: 'Panoya kopyalandı',
    ctaBadge: '2027+ Hackathon Sezonuna Hazır',
    ctaTitleLead: 'Bir Sonraki Hackathon’unuzu',
    ctaTitleHighlight: 'Tam Şeffaflıkla Yayınlayın',
    ctaSubtitle:
      'Yapay Zeka, Sağlık Teknolojileri, Eğitim ve Açık Kaynak temalı etkinliklerinizde adil puanlama, 1:1 mentörlük ve otomatik GitHub cutoff deneyimine geçin.',
    ctaPrimary: 'GitHub Deposunu İncele',
    ctaSecondary: 'UXIGL Tasarım Sistemi',
    footerTagline: 'Trunçgil Teknoloji — Şeffaf, Canlı ve Adil Hackathon Yönetim Platformu',
    footerBuiltWith: 'React, TypeScript ve truncgil-uxigl ile tasarlandı.',
  },
  navLinks: [
    { label: 'Özellikler', href: '#features' },
    { label: 'Modlar & API', href: '#modes' },
    { label: 'Uygulama Ekranları', href: '#mockups' },
    { label: 'Mimari', href: '#architecture' },
    { label: 'SSS', href: '#faq' },
  ],
  heroMetrics: [
    { value: '1:1 Mentör', label: 'Kontenjan Kilidi' },
    { value: '0sn Cutoff', label: 'GitHub Hard Lock' },
    { value: '%100 Şeffaf', label: 'Anayasal Rubrik' },
    { value: 'Reverb WS', label: 'Canlı Oturum' },
  ],
  features: [
    {
      id: 'modes',
      icon: 'calendar',
      badge: 'FR-01',
      badgeTone: 'amber',
      title: 'Fiziksel, Remote & Hibrit Mod',
      description:
        'Timezone uyumlu kesin starts_at – ends_at zaman penceresi, fiziksel salon QR check-in akışı, online oda bağlantıları, konu başlıkları (tracks) ve ödül havuzu yönetimi.',
    },
    {
      id: 'mentor-quota',
      icon: 'users',
      badge: 'FR-05',
      badgeTone: 'cyan',
      title: '1:1 Mentör Zorunluluğu & Kontenjan Kilidi',
      description:
        'Kabul edilen takım sayısı onaylı mentör sayısını aşamaz (accepted_teams <= approved_mentors). Kontenjan dolduğunda başvurular otomatik yedek (waitlisted) sırasına alınır.',
    },
    {
      id: 'ws-presence',
      icon: 'activity',
      badge: 'FR-06',
      badgeTone: 'emerald',
      title: 'WebSocket Canlı Oturum & Aktiflik',
      description:
        'Kamera/ekran kaydı olmadan Laravel Reverb presence & heartbeat ile katılımcı ve takım bazlı online, active, idle, offline süreleri ile kesinti logları canlı izlenir.',
    },
    {
      id: 'github-cutoff',
      icon: 'git-branch',
      badge: 'FR-07 · FR-08',
      badgeTone: 'rose',
      title: 'GitHub Repo & ends_at Hard Cutoff',
      description:
        'Her takım için zorunlu GitHub repo entegrasyonu; son geçerli commit ve release bitiş saatinde otomatik kilitlenir, ends_at sonrası gelenler kesinlikle invalid işaretlenir.',
    },
    {
      id: 'constitution',
      icon: 'scale',
      badge: 'FR-03 · FR-09',
      badgeTone: 'cobalt',
      title: 'Anayasal Kabul & Jüri Rubrik Stüdyosu',
      description:
        'Global kabul ve puanlama anayasasını her hackathon veya track için özelleştirin (toplam %100 ağırlık doğrulaması) ve mentör=jüri çıkar çatışmasını (COI) otomatik engelleyin.',
    },
    {
      id: 'transparency',
      icon: 'award',
      badge: 'FR-02 · FR-11',
      badgeTone: 'amber',
      title: 'Şeffaf Puan Kırılımı & PDF Sertifika',
      description:
        'Aktif rubrik ağırlıkları, kilitli release hash’leri ve kriter bazlı jüri puan kırılımları landing page’de şeffaf yayınlanır; /verify/{code} doğrulamalı PDF sertifika üretilir.',
    },
  ],
  eventModes: [
    {
      id: 'physical',
      tabLabel: 'Fiziksel & Hibrit',
      badge: 'Salon + QR Check-in',
      title: 'Fiziksel Etkinliklerde Sıfır Kaos, Tam Kontrol',
      description:
        'Kabul edilen takımlar için otomatik QR check-in bileti üretilir, 1:1 mentör masaları eşleştirilir ve salon ekranlarında canlı geri sayım ile aktiflik panosu yansıtılır.',
      highlights: [
        'Onaylı mentör sayısı kadar takım kabulü (MentorCapacityGuard)',
        'Fiziksel salon girişi için anlık QR check-in doğrulaması',
        'Hibrit etkinliklerde salon + uzaktan takımların tek panoda takibi',
      ],
      codeTitle: 'GET /api/v1/hackathons/ai-health-2027',
      codeSnippet: PHYSICAL_API_SNIPPET,
      previewImage: '/assets/mockup/03-mentor-quota-matching.jpg',
      previewAlt: '1:1 Mentör Kontenjanı ve Fiziksel QR Check-in Ekranı',
    },
    {
      id: 'remote',
      tabLabel: 'Remote & WebSocket',
      badge: 'Laravel Reverb + GitHub',
      title: 'Uzaktan Hackathon’larda Güvenilir Canlı Takip',
      description:
        'İnvaziv proctoring yerine WebSocket heartbeat ve GitHub Webhook sinyalleriyle aktiflik ölçülür; bitiş saniyesinde son geçerli commit ve release otomatik kilitlenir.',
      highlights: [
        'WSS presence & heartbeat ile online / active / idle / offline takibi',
        'GitHub Webhook & API ile Intern App tarzı commit zaman çizelgesi',
        'ends_at sonrası gönderilen commit ve release’lerin otomatik invalid işareti',
      ],
      codeTitle: 'WSS /app/hackathon.2027.presence',
      codeSnippet: REMOTE_WS_SNIPPET,
      previewImage: '/assets/mockup/02-github-cutoff-engine.jpg',
      previewAlt: 'GitHub Commit ve ends_at Hard Cutoff Motoru Ekranı',
    },
    {
      id: 'transparency',
      tabLabel: 'Şeffaf Anayasa & API',
      badge: 'Public Transparency',
      title: 'Herkese Açık Anayasa, Rubrik ve Puan Kırılımı',
      description:
        'Jüriler yalnızca geçerli cutoff snapshot’ını puanlar. Ağırlıklı skorlar, kriter bazlı puan kırılımları ve doğrulanabilir sertifikalar topluluğa açık biçimde sunulur.',
      highlights: [
        'Global anayasadan miras alma ve hackathon/proje bazlı sürümleme',
        'Mentörün kendi takımını puanlamasını engelleyen otomatik COI kalkanı',
        '/verify/{code} uç noktasıyla kriptografik PDF sertifika doğrulaması',
      ],
      codeTitle: 'GET /api/v1/hackathons/ai-health-2027/transparency',
      codeSnippet: TRANSPARENCY_API_SNIPPET,
      previewImage: '/assets/mockup/05-transparency-scores-certificate.jpg',
      previewAlt: 'Şeffaf Puan Kırılımı ve Doğrulanabilir Sertifika Ekranı',
    },
  ],
  mockupSlides: [
    {
      id: 'command-center',
      number: '01',
      title: 'Canlı Komuta Merkezi — WebSocket Oturum & Aktiflik İzleyici',
      description:
        'Geri sayım, onaylı 1:1 mentör doluluk oranı, Laravel Reverb WebSocket heartbeat grafiği ve katılımcı/takım aktiflik tablosu tek UXIGL ekranında.',
      imageSrc: '/assets/mockup/01-hackathon-command-center.jpg',
    },
    {
      id: 'github-cutoff',
      number: '02',
      title: 'GitHub Cutoff Motoru — Commit Zaman Çizelgesi & Hard Lock',
      description:
        'Intern App tarzı commit ve katkıcı dağılımı; kırmızı ends_at bitiş çizgisinden önce kilitlenen geçerli release (v1.4.0) ve sonrası otomatik invalid damgası.',
      imageSrc: '/assets/mockup/02-github-cutoff-engine.jpg',
    },
    {
      id: 'mentor-quota',
      number: '03',
      title: '1:1 Mentör Kontenjanı — Takım Eşleştirme & QR Check-in',
      description:
        'accepted_teams <= approved_mentors kuralıyla canlı kontenjan kilidi, otomatik yedek (waitlisted) kuyruğu, fiziksel salon QR kartı ve COI koruyucusu.',
      imageSrc: '/assets/mockup/03-mentor-quota-matching.jpg',
    },
    {
      id: 'rubric-studio',
      number: '04',
      title: 'Anayasa & Rubrik Stüdyosu — Ağırlıklı Jüri Değerlendirmesi',
      description:
        'Global anayasadan devralınan proje/track bazlı kriter ağırlıkları (%100 doğrulaması), kilitli snapshot puanlama kartı ve COI beyan onayı.',
      imageSrc: '/assets/mockup/04-constitution-rubric-studio.jpg',
    },
    {
      id: 'transparency-cert',
      number: '05',
      title: 'Şeffaflık Portalı — Jüri Puan Kırılımı & PDF Sertifika',
      description:
        'Kriter bazlı şeffaf liderlik tablosu, doğrulanmış GitHub release hash bağlantısı ve /verify/{code} QR kodlu resmi PDF sertifika önizlemesi.',
      imageSrc: '/assets/mockup/05-transparency-scores-certificate.jpg',
    },
  ],
  architectureLayers: [
    {
      step: '01',
      title: 'Presentation (UXIGL)',
      subtitle: 'Feature-based React 19 arayüzü, ince Laravel Controller & API Resources.',
      modules: ['truncgil-uxigl', 'session-monitor', 'github-tracker', 'transparency'],
    },
    {
      step: '02',
      title: 'Application (Use Cases)',
      subtitle: 'Atomik iş akışı aksiyonları; dış kütüphanelerden tamamen bağımsız.',
      modules: [
        'SyncRepositoryCommitsAction',
        'LockHackathonSubmissionsAction',
        'RecordSessionHeartbeatAction',
        'PublishTransparencyReportAction',
      ],
    },
    {
      step: '03',
      title: 'Domain (SOLID Rules)',
      subtitle: 'Saf iş kuralları, Value Object’lar, Enum’lar ve Strategy arayüzleri.',
      modules: [
        'MentorCapacityGuard',
        'CommitDeadlineValidator',
        'ReleaseCutoffLockService',
        'ConstitutionResolver',
      ],
    },
    {
      step: '04',
      title: 'Infrastructure',
      subtitle: 'Laravel 12, Reverb WS, MySQL 8, Redis Pub/Sub ve GitHub Webhook adaptörü.',
      modules: ['Laravel Reverb', 'MySQL 8', 'Redis Queue', 'GitHub Webhooks'],
    },
  ],
  techStack: SHARED_TECH_STACK,
  faqItems: [
    {
      id: 'mentor-lock',
      question: '1:1 mentör kontenjan kilidi nasıl çalışır?',
      answer:
        'Her kabul edilen takımın veya bireysel katılımcının zorunlu olarak 1 onaylı mentörü bulunur. accepted_teams sayısı approved_mentors sayısına ulaştığında yeni kabul otomatik olarak engellenir ve başvurular yedek (waitlisted) sırasına alınır.',
    },
    {
      id: 'cutoff-rule',
      question: 'Hackathon bitiş saatinden (ends_at) sonra atılan commit’lere ne olur?',
      answer:
        'CommitDeadlineValidator ve ReleaseCutoffLockService bitiş anında son geçerli commit ve GitHub Release sürümünü otomatik kilitler. ends_at anından 1 saniye sonra dahi gelen commit ve release’ler invalid işaretlenerek jüri değerlendirmesi dışında bırakılır.',
    },
    {
      id: 'privacy-ws',
      question: 'Canlı oturum takibi kamera veya ekran görüntüsü kaydediyor mu?',
      answer:
        'Hayır. Sistem invaziv gözetim (proctoring) yapmaz. Yalnızca hackathon starts_at–ends_at aralığında Laravel Reverb WebSocket heartbeat/presence sinyalleri ve GitHub commit aktivitesi üzerinden şeffaf aktiflik ölçer.',
    },
    {
      id: 'constitution-override',
      question: 'Her hackathon veya konu (track) için puanlama rubriği özelleştirilebilir mi?',
      answer:
        'Evet. Platform genelindeki anayasal kabul ve jüri rubrik şablonu yeni bir hackathon veya track açıldığında miras alınır ve ağırlık toplamı %100 olacak şekilde proje bazında sürümleyerek düzenlenebilir.',
    },
    {
      id: 'coi-guard',
      question: 'Bir mentör aynı zamanda jüri üyesiyse çıkar çatışması nasıl önlenir?',
      answer:
        'Sistem rol ve eşleştirme ilişkilerini otomatik denetler; bir mentör aynı etkinlikte jüri olarak görev alıyorsa 1:1 eşleştiği kendi takımını puanlaması yazılım seviyesinde engellenir (otomatik COI).',
    },
    {
      id: 'certificates',
      question: 'Sertifikalar nasıl doğrulanır?',
      answer:
        'Katılımcılar, dereceye giren takımlar, mentörler ve jüriler için benzersiz doğrulama kodlu PDF sertifikalar üretilir. Her sertifika üzerindeki QR kod veya /verify/{code} adresi üzerinden anlık doğrulanabilir.',
    },
  ],
  quickStartCommand: SHARED_QUICKSTART_COMMAND,
};
