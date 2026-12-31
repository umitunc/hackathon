import type { Tenant } from '@domain/models/tenant';

export const MOCK_TENANTS: readonly Tenant[] = [
  {
    id: 'tnt-truncgil-2027',
    slug: 'truncgil-teknoloji',
    name: 'Trunçgil Teknoloji',
    taglineTr: 'Ulusal Yapay Zeka & Açık Kaynak Hackathon Merkezi (2027)',
    taglineEn: 'National AI & Open-Source Hackathon Hub (2027)',
    primaryColor: '#0EA5E9',
    accentColor: '#F59E0B',
    allowedOrigins: [
      'https://hackathon.truncgil.com',
      'https://intern.truncgil.com',
      'http://localhost:*',
    ],
    status: 'active',
    logoPath: '/brand/truncgil-hackathon.png',
  },
  {
    id: 'tnt-anadolu-2027',
    slug: 'anadolu-yazilim-akademisi',
    name: 'Anadolu Yazılım Akademisi',
    taglineTr: 'Üniversiteler Arası Hibrit Bulut & Sağlık Teknolojileri Maratonu',
    taglineEn: 'Inter-University Hybrid Cloud & HealthTech Marathon',
    primaryColor: '#10B981',
    accentColor: '#38BDF8',
    allowedOrigins: [
      'https://akademi.hackathon.truncgil.com',
      'https://anadolu-akademi.org.tr',
    ],
    status: 'active',
    logoPath: '/brand/truncgil-hackathon.png',
  },
  {
    id: 'tnt-gaziantep-2027',
    slug: 'gaziantep-teknopark',
    name: 'Gaziantep Teknopark',
    taglineTr: 'Endüstri 5.0, Akıllı Üretim ve Sürdürülebilir Enerji Hackathonu',
    taglineEn: 'Industry 5.0, Smart Manufacturing & Clean Energy Hackathon',
    primaryColor: '#6366F1',
    accentColor: '#F97316',
    allowedOrigins: [
      'https://gaziantep.hackathon.truncgil.com',
      'https://gaziantepteknopark.com.tr',
    ],
    status: 'active',
    logoPath: '/brand/truncgil-hackathon.png',
  },
] as const;
