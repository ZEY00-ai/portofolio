export const fallbackCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'backend', label: 'Backend & API', color: 'lime' },
  { id: 'mobile-web', label: 'Mobile & Web', color: 'sky' },
  { id: 'pbl', label: 'PBL & Kompetisi', color: 'peach' },
]

// Label "Contoh" muncul di kartu supaya tidak terlihat seperti kredensial asli
export const fallbackCertificates = [
  { id: 'sample-1', title: 'Pengembangan REST API dengan Laravel', issuer: 'Penyelenggara Contoh', date: '2026-03', category: 'backend', credentialId: 'CONTOH-0001', imageUrl: '', verifyUrl: '', sample: true },
  { id: 'sample-2', title: 'Pengembangan Aplikasi Mobile dengan Flutter', issuer: 'Penyelenggara Contoh', date: '2026-01', category: 'mobile-web', credentialId: 'CONTOH-0002', imageUrl: '', verifyUrl: '', sample: true },
  { id: 'sample-3', title: 'Peserta Project Based Learning (PBL)', issuer: 'Politeknik Negeri Padang', date: '2026-07', category: 'pbl', credentialId: 'CONTOH-0003', imageUrl: '', verifyUrl: '', sample: true },
]