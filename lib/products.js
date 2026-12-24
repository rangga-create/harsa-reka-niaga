// Katalog produk publik — sumber data: content/products.json.
//
// File itu diedit lewat /admin (Sveltia CMS, login GitHub) atau manual /
// via CLI `node scripts/admin.mjs`. File ini hanya loader tipis agar
// halaman & komponen lama tidak berubah.
//
// Status "Available on inquiry" berarti produk dapat disourcing melalui
// jaringan supplier; stok, spesifikasi, dan volume selalu dikonfirmasi
// per inquiry (bukan stok live). Jangan isi angka spek/MOQ di sini kecuali
// sudah dikonfirmasi — pakai pola "confirmed per inquiry" seperti halaman Corn.
//
// Gambar: foto upload baru masuk public/media/uploads/ (path JSON:
// "/media/uploads/<file>"). Foto lama tetap di public/media/documentation/
// dan public/images/. Satu-satunya gambar stok sementara adalah bawang
// putih (public/images/products-garlic.jpg, foto Unsplash) — ganti dengan
// foto produk asli bila sudah tersedia.
import catalog from "../content/products.json";

export const PRODUCT_CATEGORIES = catalog.categories;

export const PRODUCTS = catalog.products;

export function productsByCategory(key) {
  return PRODUCTS.filter((p) => p.category === key);
}

export function categoryLabel(key) {
  return PRODUCT_CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

// Nilai parameter ?product= untuk prefill form inquiry.
export function inquiryProductParam(p) {
  return encodeURIComponent(`${p.name} (${p.aliasId})`);
}
