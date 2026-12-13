# Stitch homepage — extracted reference
Source: user-supplied stitch_yanginibeda_academy_platform.zip, code.html (1,614,210 bytes). This is a textual extraction, not the original HTML. Browser extension scripts, external scripts, embedded portrait and remote images are not copied. All sample commercial data and instructor identity below are unapproved demo content.

## Header
YB / Yanginibeda Academy / Kelas / Produk Digital / Tentang / Masuk. Replace placeholder with official logo.

## Hero
Kurikulum Pemula • Bahasa Indonesia
# Belajar Fullstack dari Nol
Bangun aplikasi web nyata dari baris kode pertama hingga siap diakses pengguna, dengan materi terstruktur dan sesi mentoring langsung.
CTA: Lihat Kelas / Lihat Produk Digital.
Code preview: src/app/api/kelas/route.ts, Siap Deploy, HTTP 200 OK, Modul 04.
```ts
export async function GET() {
  const batch = {
    kelas: "Fullstack Web dari Nol",
    sesi: "Live Mentoring • 12 Pertemuan",
    status: "Terbuka untuk Pemula"
  };
  return Response.json({ data: batch });
}
```

## Info & Update
Batch 04 Fullstack Web dibuka; Modul Next.js App Router & PostgreSQL; private 1-on-1; Checklist Deploy Produksi Pemula. Use verified dynamic announcements; private booking not approved.

## Benefits
- Live Mentoring: Tanya jawab langsung dan review kode tiap pekan.
- Project-Based: Setiap modul menghasilkan aplikasi yang bisa dijalankan.
- Beginner-Friendly: Disusun bertahap tanpa asumsi pengalaman coding.

## Kelas Unggulan
Program belajar intensif dengan batch terjadwal, tugas praktik, dan pendampingan mentor.
| Demo course | Batch | Date | Seats | Regular IDR | Private IDR |
|---|---|---|---:|---:|---:|
| Fullstack Web Development dari Nol | 04 | 12 Jan 2027 | 12 | 1250000 | 4000000 |
| Frontend React & Next.js Modern | 05 | 26 Jan 2027 | 10 | 1150000 | 3500000 |
| Backend Node.js, REST API & PostgreSQL | 06 | 9 Feb 2027 | 8 | 1150000 | 3500000 |
All sample cards show 12 Pertemuan • 19.30 WIB and Detail Kelas. Use real catalog data before launch.

## Alur Belajar Bertahap
1. Dasar — HTML semantik, CSS, JavaScript.
2. Frontend — responsive component UI and state.
3. Backend — API, validation, auth and relational storage.
4. Deploy — domain, environment variables, release.
CTA: Lihat Kurikulum.

## Produk Digital
| Demo title | Type | IDR |
|---|---|---:|
| Starter Kit HTML & Tailwind | Template ZIP | 149000 |
| Panduan Praktis REST API & SQL | E-Book PDF | 99000 |
| Checklist Deploy Produksi | Checklist PDF & Repo | 79000 |
Sample access is lifetime. Actual access configurable per product.

## Pengajar Utama
Source placeholder: Raka Pratama, experience since 2019; tags HTML/CSS, Next.js, PostgreSQL, Git. Replace with verified owner profile and approved photo.

## Pertanyaan Umum
Topics: prerequisites, live schedule, access duration, payment methods, refund. Sample answers include laptop/internet, twice-weekly 19.30 WIB, recordings, DOKU VA/QRIS/cards, refund up to three days before batch and no refund for downloaded products. These are not approved policies or confirmed payment methods.

## Closing
Mulai belajar dengan project nyata. Pilih batch kelas yang sesuai dengan jadwal Anda atau pelajari materi mandiri dari produk digital. CTA: Pilih Kelas.

## Footer
Brand, navigation, contact, legal and copyright. Verify sample contact and operating hours before publishing.

## Implementation
Follow docs/DESIGN.md section 11. Rebuild as React components, not CDN HTML. Original HTML remains outside Git; use uploaded ZIP for exact visual comparison. Turso remains application database; PostgreSQL may be curriculum content.
