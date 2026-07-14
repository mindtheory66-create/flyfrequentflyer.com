# Product Requirement Document (PRD)

## FlyFrequentFlyer.com — Platform Travel Hacking & Deal Alerts

| Dokumen | Detail |
|---|---|
| **Nama Proyek** | FlyFrequentFlyer.com Revamp & CMS |
| **Versi PRD** | 1.0 |
| **Tanggal** | 24 Juni 2026 |
| **Penulis** | Tim Produk |
| **Target Pasar** | Amerika Serikat |
| **Tujuan Utama** | Membangun situs otoritatif, traffic-generator tinggi, ramah SEO, dan mudah dikelola melalui CMS, dengan konten dinamis hasil integrasi API. |

---

## 1. Ringkasan Eksekutif
FlyFrequentFlyer.com akan dikembangkan menjadi platform **one-stop travel hacking** bagi warga AS yang mencari tiket pesawat murah, memaksimalkan poin/miles, dan rekomendasi kartu kredit. Situs menggabungkan blog otoritatif, newsletter deal alert, tools interaktif (kalkulator miles), serta landing page “Affordable Air Ticket Booking” yang sudah memiliki sejarah ranking. Monetisasi melalui afiliasi (kartu kredit, OTAs) dan subscription premium.

---

## 2. Tujuan Produk
- Menghasilkan **traffic organik masif** dari mesin pencari melalui konten mendalam dan halaman pilar yang teroptimasi.
- Menyediakan pengalaman pengguna **profesional, cepat, mobile-friendly**.
- Memudahkan tim editorial mengelola konten tanpa bergantung pada developer (CMS headless + spreadsheet untuk data dinamis).
- Menampilkan **konten dinamis** (harga tiket terkini, promo transfer miles) dengan integrasi API sehingga selalu segar.
- Membangun database email besar melalui lead magnet dan langganan newsletter.

---

## 3. Target Pengguna
- **Primer:** Traveler AS usia 25–55, tech-savvy, pemilik kartu kredit rewards, sering bepergian domestik/internasional.
- **Sekunder:** Pemula yang ingin belajar travel hacking, backpacker budget-conscious, pensiunan yang suka traveling.
- **Pain points:** Harga tiket mahal, bingung cara menggunakan miles, tidak tahu kartu kredit mana yang cocok, kesulitan menemukan promo yang valid.

---

## 4. Fitur Prioritas (MoSCoW)

| Prioritas | Fitur |
|---|---|
| **Must** | CMS untuk artikel & halaman statis, halaman pillar “Affordable Air Ticket Booking” yang diperbarui, newsletter signup, integrasi afiliasi, performa cepat (Lighthouse >90), mobile responsive, SEO on-page (meta, schema, sitemap). |
| **Should** | Tools interaktif (kalkulator nilai miles, kalkulator transfer points), halaman dinamis “Today’s Flight Deals” dari spreadsheet/API, integrasi widget afiliasi tiket (Skyscanner/Expedia), dark mode. |
| **Could** | Dashboard personalisasi (simpan rute favorit), forum mini, fitur bandingkan kartu kredit interaktif, integrasi API maskapai untuk status penerbangan. |
| **Won’t (saat ini)** | Booking engine sendiri, jual-beli miles, aplikasi mobile native. |

---

## 5. Arsitektur Halaman & Navigasi

### 5.1 Struktur Halaman
1. **Homepage**  
   - Hero section: proposisi nilai “Fly More, Spend Less — Your Guide to Affordable Flights & Maximizing Miles” + CTA newsletter (free e-book).  
   - Section “Today’s Top Flight Deals” (dinamis dari Google Sheets/API).  
   - Section “Latest Articles” (grid 3 kolom).  
   - Section “Best Credit Cards for Travelers” (highlight 3–4 cards, affiliate CTA).  
   - Footer dengan link navigasi, social proof (“As seen on…”).

2. **Halaman Blog**  
   - `/blog` — index artikel dengan filter kategori dan pencarian.  
   - Kategori utama: *Travel Hacking*, *Airline News*, *Credit Cards*, *Destination Guides*, *Flight Deals*.  
   - Template artikel: konten panjang dengan table of contents, call-out box afiliasi, related posts, breadcrumb.

3. **Halaman Pilar: /affordable-air-ticket-booking**  
   - Konten ultimate guide (5.000+ kata) mencakup strategi booking murah, perbandingan OTAs, tips flexible date, cara gunakan miles.  
   - **Embedded widget** pencarian tiket (dari API afiliasi Skyscanner/Travelpayouts) dengan hasil langsung di halaman.  
   - Interaktif “Price Calendar” jika memungkinkan via API.  
   - Lead magnet inline: “Download Cheat Sheet: 7 Tricks to Save $300 on Flights”.  

4. **Halaman Deals**  
   - `/flight-deals` — daftar penawaran terkurasi dari tim (bisa auto-populate dari Google Sheets via API Next.js).  
   - Setiap deal: rute, harga, tanggal berlaku, cara booking (cash atau miles), link afiliasi. Filter by origin city.

5. **Halaman Tools**  
   - `/tools/mileage-calculator` — kalkulator untuk konversi nilai miles ke dollar.  
   - `/tools/transfer-points-calculator` — simulasi transfer poin kartu kredit ke program frequent flyer.

6. **Halaman Credit Cards**  
   - `/credit-cards` — tabel perbandingan kartu (bisa dinamis dari data JSON/Sheet) dengan link afiliasi.

7. **Halaman Statis**  
   - About, Contact, Privacy Policy, Terms of Service, Affiliate Disclosure.

### 5.2 Navigasi Utama
- Home | Blog | Flight Deals | Credit Cards | Tools | About  
- Tombol “Subscribe” (newsletter) di header.

---

## 6. CMS Requirement
**Pendekatan:** Headless CMS agar konten mudah dikelola, sementara frontend di-generate static (SSG) untuk kecepatan. Rekomendasi: **Sanity.io** (real-time, free tier generous, editor ramah) atau **Strapi** (self-hosted, fleksibel). Pilihan alternatif: **Ghost** (built-in newsletter & membership, tetapi kurang fleksibel untuk tipe konten khusus).

### 6.1 Fitur CMS
- **Custom Post Types:** Article, Deal, Credit Card, Tool Page, Static Page.
- **Field Management:**  
  - Article: title, slug, author, publish date, category, tags, featured image, excerpt, body (rich text + markdown), SEO meta (title, description, og:image), table of contents auto-generate.  
  - Deal: origin, destination, price, currency, travel dates, booking link, affiliate link, expiration date, type (cash/miles), status (active/expired).  
  - Credit Card: card name, issuer, welcome bonus, annual fee, key benefits, affiliate link, rating, image.  
  - Tool: content block dengan kemampuan embed React components (kalkulator) — bisa di-handle via shortcode atau custom block.
- **Media Library:** optimized images (auto WebP conversion).
- **User Roles:** Admin, Editor, Author.
- **Revision History & Draft/Publish.**
- **Scheduled Publishing.**
- **API Webhook** untuk trigger rebuild Next.js (Incremental Static Regeneration) setiap ada perubahan konten.
- **Integrasi Google Sheets** (opsional) untuk update massal deals atau nilai miles. CMS dapat membaca data dari sheet melalui API route khusus, atau menggunakan Sanity’s external data sync.

---

## 7. Desain & UX
- **Prinsip:** Bersih, modern, trustable, warna biru langit + aksen oranye (travel feel), tipografi sans-serif mudah dibaca (Inter atau DM Sans).
- **Responsif mobile-first**, sentuhan micro-interaction (hover, lazy load).
- **Kecepatan:** Target First Contentful Paint < 1.5s, Time to Interactive < 3s. Implementasi gambar next-gen (WebP, AVIF), CDN, font subset, minimal JavaScript.
- **Struktur Halaman:**  
  - Header sticky dengan navigasi sederhana.  
  - Footer lebar dengan kategori, social links, newsletter form.  
  - Card-based layout untuk artikel dan deals.  
  - Kalkulator interaktif dengan input sederhana dan hasil visual (chart kecil).
- **Aksesibilitas:** ARIA labels, kontras warna cukup, keyboard navigable.

---

## 8. Integrasi API & Dynamic Content
Untuk membuat konten kaya dan selalu segar, berikut API yang direkomendasikan:

| API | Kegunaan | Catatan |
|---|---|---|
| **Skyscanner API** (via Travelpayouts affiliate) | Menampilkan harga tiket real-time, widget pencarian, kalender harga. | Travelpayouts memberikan akses API + widget putih-label. Bisa embed iframe atau fetch data via API untuk custom UI. Komisi afiliasi. |
| **Expedia Affiliate API** / **Kayak API** | Alternatif widget booking tiket & hotel. | Berguna untuk halaman destinasi. |
| **Google Sheets API** | Mengelola data dinamis: daftar deals, perbandingan kartu kredit, nilai miles program loyalitas. | Tim tinggal update spreadsheet, website fetch otomatis via Next.js API routes & revalidate ISR. Tanpa masuk CMS. |
| **Mailchimp / ConvertKit API** | Form newsletter subscribe, trigger email sequence, segmentasi. | Pilih ConvertKit jika target kreator, Mailchimp untuk skala besar. |
| **AwardWallet / Points.com API** (jika ada akses) | Menampilkan nilai tukar poin real-time, tracking program loyalitas. | Terbatas, perlu partnership. Sebagai alternatif, data bisa diambil manual dari sumber resmi dan diupdate via Sheets. |
| **Aviationstack / FlightAware API** | Informasi penerbangan, status, jadwal. | Untuk menambah artikel dinamis seperti “Current flight disruptions”. |

**Implementasi Dinamis:**  
- Halaman “Flight Deals” dibangun dengan ISR (revalidate setiap 30 menit) mengambil data dari Google Sheets (yang diperbarui oleh tim editorial). Tampilkan kartu deal dengan link afiliasi.  
- Halaman artikel dapat menyertakan **komponen “Live Price”** yang menampilkan harga tiket rute tertentu (fetch dari Skyscanner API) dengan cache client-side.  
- Kalkulator nilai miles: rules dan data konversi disimpan di JSON atau Sheets, kalkulasi di frontend.

---

## 9. Technology Stack (Rekomendasi)
- **Frontend:** Next.js 14+ (App Router), React 18, Tailwind CSS (untuk styling cepat), Shadcn UI (komponen aksesibel).  
- **CMS:** Sanity.io (headless, real-time) — dengan Sanity Studio yang dihost terpisah.  
- **Database:** Sanity managed datastore; untuk caching sheet data, gunakan server-side fetch dengan Redis (opsional).  
- **Hosting:** Vercel (free pro untuk tim kecil, edge network, ISR native).  
- **Image Optimization:** Next.js Image component + Sanity image pipeline.  
- **Search:** Fuse.js (client-side) atau Algolia jika konten sangat banyak.  
- **Analytics:** Google Analytics 4 + Google Search Console.  
- **Newsletter:** ConvertKit (rekomendasi) dengan form embed atau API custom.  
- **Monitoring:** Vercel Analytics + Sentry (error tracking).

**Alur Kerja Konten Dinamis:**  
1. Editor update Google Sheet “Flight Deals”.  
2. Next.js API route `/api/deals` membaca sheet via Google Sheets API.  
3. Halaman `/flight-deals` menggunakan fetch ke route tersebut saat build (ISR) atau client-side.  
4. Setelah rebuild (setiap 30 menit atau manual trigger), halaman terbaru ter-deploy.

---

## 10. SEO & Traffic Generator Strategy
- **Arsitektur URL:**  
  - `/blog/category/travel-hacking/`  
  - `/blog/article-title`  
  - `/flight-deals`  
  - `/tools/mileage-calculator` (tool interaktif, dapat backlink)
- **Schema Markup:** Article, FAQ, HowTo, Breadcrumb, Organization.
- **Internal Linking:** Otomatis dari artikel relevan, sidebar “Related posts”.
- **Sitemap.xml** auto-generate via Next.js.
- **RSS Feed** untuk blog (opsional).
- **Core Web Vitals:** Pastikan semua halaman hijau di GSC.
- **Backlink Strategy:** Tools interaktif sebagai link magnet, konten data-driven (original research) contoh: “Average Miles Needed for Domestic US Flights 2026”.

---

## 11. Monetisasi
1. **Afiliasi Kartu Kredit:** Link apply di artikel dan halaman perbandingan (Chase, Amex, dll).  
2. **Afiliasi OTAs:** Booking.com, Expedia, Skyscanner widget, Travelpayouts.  
3. **Newsletter Premium:** $10/bulan untuk deal eksklusif, akses early, analisis mendalam.  
4. **Iklan Display:** Mediavine setelah traffic mencapai 50k sessions/bulan.

---

## 12. Roadmap & Milestone

| Fase | Deliverables | Estimasi |
|---|---|---|
| **Fase 0: Setup** | Domain & hosting, brand guideline, wireframe, setup repo Next.js + Sanity. | Minggu 1–2 |
| **Fase 1: MVP** | CMS custom types, homepage, blog template, halaman pilar “affordable-air-ticket-booking” (statis), newsletter form, deployment. | Minggu 3–6 |
| **Fase 2: Konten** | Restorasi halaman lama, produksi 15 artikel pilar, setup Google Sheets integrasi deals dasar. | Minggu 7–10 (paralel) |
| **Fase 3: Dinamis** | Integrasi Skyscanner widget di halaman pilar, halaman deals dinamis dari sheet, kalkulator miles, halaman credit cards. | Minggu 11–14 |
| **Fase 4: Growth** | Optimasi SEO lanjutan, A/B testing CTA, implementasi newsletter premium, mediavine application. | Minggu 15+ |

---

## 13. Risiko & Mitigasi
- **API afiliasi tidak menyediakan data yang dibutuhkan:** Gunakan fallback statis dari sheet yang diperbarui manual.  
- **Kecepatan build ISR terlalu sering:** Batasi frekuensi revalidate, gunakan on-demand revalidation via webhook hanya saat sheet berubah.  
- **Konten dinamis berat di client-side:** Gunakan React Server Components + streaming jika perlu.  
- **Keterbatasan akses API AwardWallet:** Andalkan data manual yang dikumpulkan via riset.

---

Dokumen PRD ini akan menjadi acuan untuk pengembangan awal. Selanjutnya dapat dibuat wireframe, desain UI detail, dan spesifikasi teknis.