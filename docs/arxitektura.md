# P07 — Arxitektura va ekran sxemalari

Ushbu hujjat 1-topshiriq (`P07_SWE25102A_Ikromxonov_01.pdf`) asosida tayyorlangan.

## Arxitektura modeli
Tizim **Client–Server (Modulli monolit)** yondashuvida loyihalangan:
- **Frontend (Cloudflare Pages):** `React + Vite + TypeScript` (hozircha statik prototip `https://yotoqxona.pages.dev` da ishlamoqda)
- **Backend (Cloudflare Workers):** `Hono + TypeScript` API — autentifikatsiya, ariza tekshiruvi va xona taqsimoti modullari
- **Saqlash qatlami:** `Cloudflare D1 + Drizzle ORM` (arizalar, 187 ta xona, tarix), `Cloudflare KV` (xodim sessiyasi), `Cloudflare R2` (PDF hujjatlar)

## Ekranlar oqimi (`W01–W04`)
1. **W01 — Bosh sahifa:** yotoqxona bo‘yicha umumiy statistika (187 ta xona, band/bo‘sh holat) va ariza berishga o‘tish.
2. **W02 — Ariza shakli:** talaba ma’lumotlari va hujjatlar (`pasport`, `086-shakl`) chek-listi.
3. **W03 — Talaba kabineti:** ariza holatini kuzatish, qaytarilgan arizani tuzatish va order olish.
4. **W04 — Xodim paneli:** himoyalangan kirish, arizalarni ko‘rib chiqish va bo‘sh o‘rin bor xonaga joylashtirish.

## Asosiy ma’lumotlar modeli
- `rooms`: `roomNumber`, `floor`, `capacity`, `occupied`
- `applications`: `id`, `studentName`, `status`, `assignedRoom`
- Maxfiylik: tashqi va umumiy ko‘rinishlarda faqat bandlik soni ko‘rsatiladi.
