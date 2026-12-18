# P07 — Universitet yotoqxonasiga joylashish portali

**Fan:** DIK1305 — Dasturiy injiniringga kirish (2026–2027)  
**Talaba:** Ikromxonov Shoxnurmirzo (`SWE 25 102 A`)  
**Loyiha kodi:** `P07`  
**Jonli prototip:** https://yotoqxona.pages.dev

## Muammo
Yotoqxonaga joylashish jarayonida talabalar arizasi va hujjatlarini (pasport, 086-shakl) qo‘lda tekshirish ko‘p vaqt oladi. Xonalar sig‘imi va bandlik holati yagona tizimda yuritilmagani sababli bir xonaga ortiqcha o‘rin biriktirib yuborish xavfi tug‘iladi.

## Asosiy biznes qoidasi
**To‘lgan xonaga joylashtirishni rad etish:** har bir xonaning aniq sig‘imi (`capacity`) va band o‘rinlari soni (`occupied`) bor. Agar `occupied >= capacity` bo‘lsa, tizim yangi arizani qabul qilmaydi va `409 ROOM_FULL` xatosini qaytaradi. Xonada bo‘sh o‘rin bo‘lsa (`occupied < capacity`), talaba joylashtiriladi (`201 PLACED`) va band o‘rinlar soni 1 taga oshadi.

Maxfiylik talabiga ko‘ra, umumiy ro‘yxatda faqat xonaning band yoki bo‘sh o‘rinlar soni ko‘rsatiladi, yashovchi talabalarning shaxsiy ma’lumotlari ochiq ko‘rsatilmaydi.

## Loyiha tuzilmasi
- `prototype/index.html` — 1-topshiriqdagi interaktiv UI/UX prototip (187 ta xona: 180 ta band, 7 ta bo‘sh joyi bor)
- `docs/arxitektura.md` — tizim arxitekturasi, ma’lumot oqimi va `W01–W04` ekranlar oqimi
- `docs/P07_SWE25102A_Ikromxonov_01.pdf` — 1-topshiriq hisoboti va diagrammalar
- `src/placement.mjs` — asosiy biznes qoidasi (`assignRoom`)
- `tests/placement.test.mjs` — qabul (`T01`) va rad etish (`T02`) sinovlari

## Ishga tushirish va sinov
Talab qilinadigan dastur: **Node.js 18+** (tashqi paketlar kerak emas).

```bash
node tests/placement.test.mjs
```

Kutiladigan natija:
- `T01` — bo‘sh o‘rin bor xonaga (`101-xona`, 3/4) joylashtirish: `201 PLACED` (`PASS`)
- `T02` — to‘lgan xonaga (`101-xona`, 4/4) qayta joylashtirish: `409 ROOM_FULL` (`PASS`)
