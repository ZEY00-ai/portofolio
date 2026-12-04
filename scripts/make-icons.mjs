import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const out = 'public/pwa'
await mkdir(out, { recursive: true })

// "DA" digambar dengan garis (path), bukan teks, supaya tidak bergantung pada font
const letters = `<g fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M15 22H22C31 22 33.5 27 33.5 32C33.5 37 31 42 22 42H15Z"/>
  <path d="M36 42L42.5 22L49 42M38.2 36H46.8"/>
</g>`

// maskable: latar penuh persegi, huruf dikecilkan agar aman saat dipotong bulat
const icon = (size, maskable) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  ${maskable ? '<rect width="64" height="64" fill="#18181B"/>' : '<circle cx="32" cy="32" r="32" fill="#18181B"/>'}
  <g transform="${maskable ? 'translate(32 32) scale(0.72) translate(-32 -32)' : ''}">${letters}</g>
</svg>`

const files = [
  ['icon-192.png', 192, false],
  ['icon-512.png', 512, false],
  ['icon-maskable-512.png', 512, true],
  ['apple-touch-icon.png', 180, true],
]

for (const [name, size, maskable] of files) {
  await sharp(Buffer.from(icon(size, maskable))).png().toFile(`${out}/${name}`)
  console.log('dibuat:', `${out}/${name}`)
}