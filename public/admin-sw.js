// Service worker minimal, hanya untuk memenuhi syarat instalasi PWA.
// Sengaja tidak menyimpan cache: panel admin selalu butuh data langsung dari Supabase,
// dan cache bisa membuat halaman admin menampilkan data atau versi kode yang basi.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', () => {})