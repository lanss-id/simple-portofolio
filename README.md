# Lanss studio

Website Lanss dalam Bahasa Indonesia dan Inggris, dibangun dengan Next.js App Router, React, TypeScript, dan PostgreSQL

## Menjalankan lokal

Gunakan Node.js 24 dan npm

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Buka `/id` atau `/en`, root `/` redirect permanen ke `/id`

Halaman publik diprerender, halaman konsultasi dan endpoint inquiry berjalan di server, aplikasi ini tidak lagi memakai static export

## Inquiry

Isi `DATABASE_URL` dengan PostgreSQL khusus aplikasi ini dan `INQUIRY_HASH_SECRET` dengan secret acak minimal 32 karakter

```bash
openssl rand -hex 32
npm run leads:migrate
npm run leads:list -- --limit 20
```

Jalankan migration hanya setelah memastikan URL menunjuk database Lanss yang dimaksud, migration tidak menghapus data dan aman dijalankan ulang

Form menyimpan nama, email, konteks bisnis, layanan, anggaran/jadwal opsional, persetujuan, serta sumber kunjungan bila tersedia

- Validasi dilakukan kembali di server
- Retry payload yang sama memakai ID yang sama dan tidak membuat inquiry ganda
- Maksimal 5 inquiry baru dalam 10 menit per identitas jaringan yang di-hash
- Counter pembatasan disimpan di PostgreSQL, bukan memori proses Vercel
- API menolak pengiriman saat database atau secret belum dikonfigurasi
- Halaman konsultasi menyediakan kontak langsung lewat email/WhatsApp ketika konfigurasi form belum tersedia
- Notifikasi email dan dashboard CRM belum disediakan, inquiry dibaca menggunakan CLI di atas
- Jangan commit `.env.local`, log isi inquiry, atau credential database

Session storage menyimpan attribution selama sesi tab, detail inquiry tidak disimpan di browser, angka konversi dasar diperoleh dari inquiry yang benar-benar tersimpan, belum ada pelacak traffic pihak ketiga

## Deployment

Repo GitHub `lanss-id/simple-portofolio` terhubung ke project Vercel `portofolio`, push `main` memicu deploy production ke `lanss.my.id` dan `www.lanss.my.id`

Untuk mengaktifkan penyimpanan inquiry di production

1. Provision PostgreSQL terpisah, paket gratis Neon sudah diperiksa sebagai opsi, pemilik akun perlu menyetujui terms provider
2. Pasang `DATABASE_URL` dan `INQUIRY_HASH_SECRET` sebagai environment variables production di Vercel
3. Jalankan migration ke database production Lanss menggunakan env private yang sesuai
4. Redeploy dan uji alur inquiry, lalu verifikasi record melalui CLI

Preview deploy tidak boleh memakai database production untuk pengujian sintetis

`/work/[slug]` yang lama redirect ke `/en/work/[slug]`, setiap halaman bahasa mempunyai canonical dan hreflang sendiri, sitemap dihasilkan dari data route

## Konten

Layanan dan case study dikelola di `data/studio.ts`, copy homepage di `app/[locale]/page.tsx`, konten harus tersedia dalam EN dan ID

Case study membedakan proyek pribadi, freelance, open source, dan kontribusi melalui pekerjaan profesional, tambahkan metrik hanya jika ada bukti pengukuran

## Verifikasi

```bash
npm run lint
npm test
npm run build
```

Tes integrasi PostgreSQL dijalankan hanya pada database tes disposable

```bash
INQUIRY_TEST_DATABASE_URL=postgres://user:password@localhost:5432/lanss_test npm test
```

Tanpa `INQUIRY_TEST_DATABASE_URL`, tes database dilewati secara eksplisit, tes validasi dan request tetap dijalankan

Pemeriksaan browser mencakup navigasi EN/ID, mobile, fokus error form, submit inquiry, serta halaman kontak tanpa konfigurasi database

## Di luar rilis ini

Ask Lanss, CMS, CRM visual, email notification, scoring otomatis, billing, portal klien, serta analytics traffic dan iklan
