# Harsa Reka Niaga — Next.js (versi ringan)

Konversi dari situs HTML statis (`../harsa_reka_niaga_multipage_website/`, tidak diubah) ke Next.js App Router dengan JavaScript polos — tanpa TypeScript, Tailwind, atau library tambahan (hanya `next`, `react`, `react-dom`).

Hasil build bersifat **static export**: semua halaman dirender jadi HTML statis di folder `out/`, bisa dihosting di Vercel/Netlify/hosting statis mana pun tanpa server Node.

## Menjalankan

```bash
npm install
npm run dev     # development di http://localhost:3000
npm run build   # hasil statis di folder out/
```

## Struktur

- `app/` — halaman per rute (`/about`, `/products`, `/products/agricultural/corn`, dst.), `layout.js`, dan `globals.css`
- `content/products.json` — katalog produk (kategori + produk) yang diedit lewat `/admin` atau CLI; `lib/products.js` hanya loader-nya
- `components/` — 5 komponen client kecil untuk bagian interaktif: `HomeSearch`, `ContactForm`, `InsightsExplorer` (filter + search), `CaseExplorer` (filter), `InquiryForm` (prefill dari URL + submit via email)
- `public/images/` — gambar lokal dari situs asli

## Catatan migrasi

- File `preview-hero.html`, `how.png`, dan `work.png` tidak ikut dipindah (preview dev & screenshot yang tidak direferensikan halaman mana pun).
- URL font Google di homepage asli salah ketik (`famikly=`), sudah diperbaiki; semua font kini dimuat sekali dari `app/layout.js`.
- CSS per halaman asli dipertahankan dan di-scope per rute di `globals.css` (kelas `pg-*`), jadi tampilan tidak berubah.

## Admin (edit produk & foto)

Ada dua cara mengedit katalog produk (`content/products.json` + foto). Keduanya berakhir sama: commit ke GitHub `main`, lalu Netlify rebuild otomatis (`fetch-news` + `next build`).

### 1. Lewat browser — `/admin` (untuk tim)

Buka `https://harsarekaniaga.biz.id/admin` (atau domain Netlify), login **Sign In with GitHub**. Setiap editor harus punya akun GitHub dengan akses **Write** ke repo `rangga-create/harsa-reka-niaga` — undang lewat GitHub repo → Settings → Collaborators.

Di dalamnya ada satu halaman **Katalog Produk**: edit kategori, tambah/hapus produk, ganti deskripsi/highlights, dan upload foto produk (foto baru masuk `public/media/uploads/`). Klik **Publish** → commit ke `main` → situs rebuild sendiri. Tidak ada tombol simpan server lain.

Setup sekali (sudah harus dilakukan pemilik repo):
1. Buat repo publik `rangga-create/harsa-reka-niaga` dan push kode ini ke branch `main`.
2. Hubungkan repo itu ke site Netlify `harsa-reka-niaga` (dashboard Netlify → Site configuration → Build & deploy → Continuous deployment) supaya push memicu build.
3. Daftarkan OAuth app GitHub di https://github.com/settings/applications/new dengan **Authorization callback URL** `https://api.netlify.com/auth/done`, lalu di dashboard Netlify masuk **Project configuration → Security → OAuth → Install Provider → GitHub** dan isi Client ID + Client Secret dari app itu (jangan commit secret ke repo). Ini yang membuat tombol "Sign In with GitHub" di `/admin` berfungsi; tanpa langkah ini `/admin` tampil tapi login gagal.

### 2. Lewat terminal — `scripts/admin.mjs` (shortcut lokal)

```powershell
node scripts/admin.mjs list        # lihat katalog
node scripts/admin.mjs validate    # cek slug/kategori/field wajib
node scripts/admin.mjs add         # tambah produk (ditanya satu-satu)
node scripts/admin.mjs photo shelled-corn "C:\path\foto-baru.jpg" "teks alt"
```

Setelah edit: `git add content public/media/uploads; git commit -m "..."; git push`.

### Yang TIDAK diubah lewat admin

- **News `/insights` otomatis**: diambil dari Google News RSS tiap build oleh `scripts/fetch-news.mjs` ke `app/insights/news-data.json`. Jangan edit file itu manual — akan ketimpa saat build berikutnya. News hanya refresh saat ada build (push/deploy); pertimbangkan rebuild terjadwal mingguan bila mau selalu segar tanpa edit produk.
- **Halaman detail Corn** (`app/products/agricultural/corn/page.js`) teksnya masih hardcode terpisah — mengganti foto/deskripsi Shelled Corn di admin tidak mengubah halaman detailnya.
- Semua produk di satu file JSON: hindari dua orang mengedit `/admin` bersamaan pada menit yang sama agar tidak konflik git. Foto yang di-upload langsung masuk repo, jadi kecilkan dulu foto besar sebelum upload.
