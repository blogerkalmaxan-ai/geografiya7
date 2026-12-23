# GEOGRAFIYA 7 — Digital Learning Cloud

«Geografiya — 7-sinf uchun interaktiv ish daftari» (M. M. Avezov, K. A. Abduhaliqov, 2026) asosidagi web-platforma.
Kitobning I–V boblaridagi barcha mavzular to‘liq ishlaydi.

## Texnologiyalar
- Frontend: React 19 + TypeScript + Vite + Tailwind CSS, d3-geo (3D globus va dunyo xaritasi), SheetJS (Excel)
- Backend: Supabase (Postgres + Auth + RLS + Edge Function `accounts`), loyiha: `geografiya7-cloud` (eu-central-1)
- Javob kalitlari faqat serverda (`answer_keys` jadvali, faqat o‘qituvchi/admin o‘qiy oladi); tekshirish `check_activity` funksiyasida

## Internetga joylash (Vercel)
### A) Tayyor build bilan (eng tez)
1. `geografiya7-dist.zip` ni oching.
2. Kompyuteringizda: `npx vercel deploy ./dist --prod` (Vercel hisobingizga kirishni so‘raydi).
   `dist/vercel.json` ichidagi qoida barcha sahifa manzillarini `index.html` ga yo‘naltiradi.

### B) Manba koddan (GitHub orqali)
1. Ushbu papkani GitHub’dagi yangi repozitoriyaga yuklang.
2. vercel.com → Add New → Project → repozitoriyani tanlang. Framework: **Vite**, Build: `npm run build`, Output: `dist`.
3. Environment Variables (yoki `.env` fayli): 
   - `VITE_SUPABASE_URL=https://nayuuwcyexpjkbmlsyiu.supabase.co`
   - `VITE_SUPABASE_KEY=sb_publishable_sOPhoi1Gm192_rWbYs7RRg_12IFqGcM`

## Mahalliy ishga tushirish
```
npm install
npm run dev
```

## Rollar
- O‘qituvchi: «Kirish → O‘qituvchi → Ro‘yxatdan o‘tish» (email + parol). Sinf yaratadi, o‘quvchilarni qo‘shadi (login + 6 xonali PIN avtomatik).
- O‘quvchi: sinf kodi + login + PIN.
- Administrator: Supabase SQL’da `update profiles set role='admin' where id = '<foydalanuvchi id>';`

## Server fayllari
Server qismi (SQL sxema, javob kalitlari, Edge Function) Supabase’ga o‘rnatilgan; javob kalitlari ochiq repozitoriyaga qo‘yilmaydi.
