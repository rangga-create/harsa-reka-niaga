// CMD admin lokal untuk katalog produk (alternatif terminal dari /admin).
// Tim non-teknis tetap memakai /admin di browser; script ini shortcut
// buat yang sudah di terminal. Semua perubahan menulis content/products.json
// (dan foto ke public/media/uploads/) — commit & push tetap manual:
//
//   node scripts/admin.mjs list
//   node scripts/admin.mjs validate
//   node scripts/admin.mjs add
//   node scripts/admin.mjs photo <slug> <path-file-foto> [teks-alt]
//
// Setelah edit: git add content public/media/uploads && git commit && git push
// News di /insights TIDAK disentuh script ini (otomatis dari RSS saat build).
import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = path.join(ROOT, "content", "products.json");
const UPLOAD_DIR = path.join(ROOT, "public", "media", "uploads");
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function load() {
  return JSON.parse(readFileSync(DATA_PATH, "utf8"));
}

function save(data) {
  writeFileSync(DATA_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function sanitizeFileName(name) {
  return path.basename(name).replace(/[^a-zA-Z0-9._-]+/g, "-");
}

// Salin foto lokal ke public/media/uploads/, kembalikan path web-nya.
function copyPhoto(srcPath) {
  if (!existsSync(srcPath)) {
    throw new Error(`File foto tidak ditemukan: ${srcPath}`);
  }
  mkdirSync(UPLOAD_DIR, { recursive: true });
  const fileName = sanitizeFileName(srcPath);
  copyFileSync(srcPath, path.join(UPLOAD_DIR, fileName));
  return `/media/uploads/${fileName}`;
}

function validate(data) {
  const errors = [];
  const cats = new Set((data.categories || []).map((c) => c.key));
  const slugs = new Set();
  for (const p of data.products || []) {
    const at = p.slug || "(tanpa slug)";
    if (!SLUG_RE.test(p.slug || "")) errors.push(`${at}: slug hanya boleh huruf kecil/angka/tanda -, contoh shelled-corn`);
    if (slugs.has(p.slug)) errors.push(`${at}: slug duplikat`);
    slugs.add(p.slug);
    for (const f of ["name", "aliasId", "description", "image", "imageAlt"]) {
      if (!String(p[f] || "").trim()) errors.push(`${at}: field "${f}" kosong`);
    }
    if (!cats.has(p.category)) errors.push(`${at}: category "${p.category}" tidak ada di daftar kategori`);
    if (!Array.isArray(p.highlights) || p.highlights.length < 1) errors.push(`${at}: highlights minimal 1`);
  }
  return errors;
}

function cmdList(data) {
  for (const p of data.products) {
    console.log(`${p.slug.padEnd(20)} ${p.name.padEnd(20)} [${p.category}] ${p.image}`);
  }
  console.log(`\n${data.products.length} produk.`);
}

function cmdValidate(data) {
  const errors = validate(data);
  if (errors.length) {
    console.error("VALIDASI GAGAL:");
    for (const e of errors) console.error(`  - ${e}`);
    process.exitCode = 1;
  } else {
    console.log(`OK: ${data.products.length} produk valid.`);
  }
}

async function ask(rl, label, fallback) {
  const suffix = fallback ? ` [${fallback}]` : "";
  const answer = (await rl.question(`${label}${suffix}: `)).trim();
  return answer || fallback || "";
}

async function cmdAdd(data) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const catKeys = data.categories.map((c) => c.key).join(", ");
    let slug = "";
    while (!SLUG_RE.test(slug)) {
      slug = await ask(rl, "Slug (huruf kecil, tanpa spasi, pakai -)");
      if (data.products.some((p) => p.slug === slug)) {
        console.log("Slug sudah dipakai, coba yang lain.");
        slug = "";
      }
    }
    const name = await ask(rl, "Nama produk (Inggris)");
    const aliasId = await ask(rl, "Alias Bahasa Indonesia");
    let category = await ask(rl, `Kategori (${catKeys})`, data.categories[0].key);
    while (!data.categories.some((c) => c.key === category)) {
      console.log(`Kategori harus salah satu dari: ${catKeys}`);
      category = await ask(rl, "Kategori", data.categories[0].key);
    }
    const description = await ask(rl, "Deskripsi (cukup 'confirmed per inquiry' untuk spek/volume)");
    const highlightsRaw = await ask(rl, "Highlights (pisah koma)");
    const highlights = highlightsRaw.split(",").map((s) => s.trim()).filter(Boolean);
    const photoPath = await ask(rl, "Path file foto lokal (kosong = pakai placeholder bawang putih)");
    const image = photoPath ? copyPhoto(photoPath) : "/images/products-garlic.jpg";
    const imageAlt = await ask(rl, "Teks alternatif foto (Inggris)");
    const detailHref = await ask(rl, "Halaman detail (kosongkan bila tidak ada)");

    data.products.push({
      slug,
      name,
      aliasId,
      category,
      status: "Available on inquiry",
      description,
      highlights: highlights.length ? highlights : ["Confirmed per inquiry"],
      image,
      imageAlt,
      detailHref: detailHref || null,
    });

    const errors = validate(data);
    if (errors.length) {
      console.error("VALIDASI GAGAL, tidak disimpan:");
      for (const e of errors) console.error(`  - ${e}`);
      process.exitCode = 1;
      return;
    }
    save(data);
    console.log(`\nProduk "${name}" (${slug}) ditambahkan ke content/products.json`);
    console.log("Jangan lupa: git add content public/media/uploads && git commit && git push");
  } finally {
    rl.close();
  }
}

function cmdPhoto(data, slug, srcPath, alt) {
  const product = data.products.find((p) => p.slug === slug);
  if (!product) {
    console.error(`Produk dengan slug "${slug}" tidak ditemukan. Cek lewat: node scripts/admin.mjs list`);
    process.exitCode = 1;
    return;
  }
  product.image = copyPhoto(srcPath);
  if (alt) product.imageAlt = alt;
  save(data);
  console.log(`Foto ${product.name} diganti -> ${product.image}`);
  console.log("Jangan lupa: git add content public/media/uploads && git commit && git push");
}

const [command, arg1, arg2, ...rest] = process.argv.slice(2);
const data = load();

switch (command) {
  case "list":
    cmdList(data);
    break;
  case "validate":
    cmdValidate(data);
    break;
  case "add":
    await cmdAdd(data);
    break;
  case "photo":
    if (!arg1 || !arg2) {
      console.error("Pakai: node scripts/admin.mjs photo <slug> <path-file-foto> [teks-alt]");
      process.exitCode = 1;
    } else {
      cmdPhoto(data, arg1, arg2, rest.join(" ") || undefined);
    }
    break;
  default:
    console.log("Perintah: list | validate | add | photo <slug> <file> [alt]");
    process.exitCode = command ? 1 : 0;
}
