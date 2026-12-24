# HANDOFF — Harsa Reka Niaga (Netlify) — sesi lanjut 2026-12-14

## Status terakhir (terverifikasi via API, bukan asumsi)

- Kode: SELESAI. Semua `hello@harsarekaniaga.com`/`mailto:` dihapus dari `app/`+`components/` (grep = 0), semua CTA diarahkan ke `/inquiry?product=|service=|topic=` (prefill), footer -> `/contact`.
- Form: `components/ContactForm.js` & `components/InquiryForm.js` sudah POST (AJAX) ke `/__forms.html` (Netlify Forms) lalu redirect `/thank-you`. Skeleton: `public/__forms.html` (form `contact`: name,email,company,type,message,bot-field; form `inquiry`: name,email,company,phone,interest,product,volume,specification,packaging,destination,timeline,message,bot-field).
- Build: `npm run build` sukses (22 halaman). `netlify.toml` ada (publish `out`, NODE_VERSION 22). `.netlify/` sudah di `.gitignore`.
- Netlify: CLI login OK (Angga BMW / ranggasaputraaaa453@gmail.com, team `rangga-create`, plan `credit-free` = Forms gratis unlimited). Site `harsa-reka-niaga` dibuat & ter-link lokal (`.netlify/state.json`), URL https://harsa-reka-niaga.netlify.app, deploy production `ready` id `6b1f9cf4e18645da2a14d449`.

## BLOCKER (harus klik dashboard — API/CLI resmi tidak bisa)

Pengecekan terakhir via `netlify api getSite`: `sso_login=true`, `ignore_html_forms=true`, forms terdeteksi `[]`, situs publik balas 401 edge-access. Klik yang diklaim selesai BELUM berubah di API. Ulangi di https://app.netlify.com/projects/harsa-reka-niaga :
1. Menu Forms -> Enable form detection
2. Project configuration -> General -> Visitor access -> Project visibility -> Edit visibility -> Customize this project's visibility -> Public (scope Production and previews) -> Save
3. Forms -> Submission notifications -> Email notifications -> ranggasaputraaaa453@gmail.com -> Save

## Perintah resume (dari folder harsa-nextjs)

```powershell
netlify status   # pastikan masih login & ter-link
netlify api getSite --data '{\"site_id\":\"4e88fb11-c331-441b-8692-d101ade2d052\"}' | Select-String 'sso_login|ignore_html_forms'   # target: false/false
netlify deploy --prod --no-build --json   # picu scan form setelah detection ON
netlify api listSiteForms --data '{\"site_id\":\"4e88fb11-c331-441b-8692-d101ade2d052\"}'   # target: contact + inquiry
curl.exe -s -o NUL -w "main:%{http_code}\n" https://harsa-reka-niaga.netlify.app/   # target: 200
```

Lalu test submit sungguhan dari production (form inquiry + contact), verifikasi `listSiteSubmissions`, dan minta user cek email notifikasi masuk di Gmail.

## Catatan

- Keputusan: tidak beli domain sekarang; `hello@harsarekaniaga.com` sengaja tidak ditampilkan; penerima form = Gmail di atas. Nanti kalau domain dibeli: hubungkan custom domain + Cloudflare Email Routing `hello@` -> Gmail, tampilkan lagi emailnya.
- CLI terinstall global v26.2.0 (node 22.12). Redeploy kapan pun: `netlify deploy --build --prod` atau `--no-build` bila `out/` sudah jadi.

## Update 2026-12-24 — GitHub + CMS admin (Sveltia di /admin)

- `git init -b main` SUDAH dilakukan di folder ini (sebelumnya bukan git repo). Refactor selesai: data produk pindah dari hardcode di `lib/products.js` ke `content/products.json`; `lib/products.js` kini loader tipis dengan API yang sama, jadi `app/page.js`, `app/products/page.js`, `components/HomeSearch.js`, `components/SearchExplorer.js` tidak berubah. `npm run build` terverifikasi sukses (32 halaman; `/admin`, `config.yml`, dan produk dari JSON terkonfirmasi ada di `out/`).
- Admin browser di `/admin` memakai Sveltia CMS (`public/admin/`, config `public/admin/config.yml`, backend GitHub `rangga-create/harsa-reka-niaga`, foto upload ke `public/media/uploads/`). News tetap otomatis via `scripts/fetch-news.mjs`, sengaja tidak masuk CMS. CLI lokal `scripts/admin.mjs` (`list`/`validate`/`add`/`photo`) juga sudah ada. Detail cara pakai + batasan: README bagian "Admin".
- `netlify status` terbaru: Project URL sudah `https://harsarekaniaga.biz.id` (custom domain ternyata sudah terhubung sejak HANDOFF awal).
- SELESAI 2026-12-24: repo publik https://github.com/rangga-create/harsa-reka-niaga dibuat & branch `main` ter-push (tracking `origin/main` aktif). Build terverifikasi juga sudah ter-deploy ke production via `netlify deploy --prod --no-build` (deploy `6b2c831c1df1a45ae4ade30d`); `https://harsarekaniaga.biz.id/`, `/admin/`, `/products` semua balas 200. Jadi halaman `/admin` sudah live — yang belum jalan hanya login-nya (langkah 2–3 di bawah).
- SISA LANGKAH MANUAL (browser pemilik akun, belum bisa dari CLI):
  1. Di dashboard Netlify: hubungkan repo `rangga-create/harsa-reka-niaga` ke site `harsa-reka-niaga` (Site configuration → Build & deploy → Continuous deployment) agar push = auto-build. Sementara itu deploy masih bisa manual: `netlify deploy --prod --build`. (2026-12-24: jalur API sudah dicoba agent — deploy key Netlify dibuat & dipasang ke GitHub, lalu PATCH site dengan repo object; Netlify API menerimanya tapi diam-diam tidak menyimpan link (`git_provider` tetap kosong di GET site sekarang), jadi linking memang hanya lewat install Netlify GitHub App di UI. Kedua deploy key percobaan sudah dihapus bersih. 2026-12-24 lanjutan: user menyelesaikan linking lewat UI (install Netlify GitHub App + Link repository); terverifikasi auto-deploy jalan — test push `9906b36` langsung memicu deploy Netlify `6b2c8cec6148ea757e3cd781` sampai `ready` tanpa deploy manual.)
  2. Login `/admin` diputuskan memakai **Sveltia CMS Additions** (email/password, editor tanpa akun GitHub) — OAuth app Netlify TIDAK jadi diperlukan. Worker Additions sudah ter-deploy user di `https://sveltia-cms-additions.ranggasaputraaaa453.workers.dev/` dan `public/admin/config.yml` sudah `auth_type: additions` + `base_url` ke Worker itu. PERINGATAN dari kejadian 2026-12-24: jangan connect repo situs ini ke Cloudflare Workers Builds (repo ini static export untuk Netlify; OpenNext/Worker deploy atas repo ini pasti gagal `pages-manifest.json` ENOENT) — Cloudflare hanya untuk Worker Additions dari repo template-nya.
  3. SISA: jalankan setup wizard di `/admin` (**Use Admin Secret** -> buat akun admin pertama -> install GitHub App dari wizard, *Only select repositories* = hanya repo ini), lalu buat akun editor tim di menu **Administration** (role Editor, bukan Admin). Setelah itu verifikasi E2E: editor publish 1 perubahan -> commit oleh GitHub App -> Netlify auto-build -> tampil di production.
