import ScrollReveal from "../components/ScrollReveal";

// Template Next.js di-remount setiap navigasi: dipakai untuk transisi
// fade masuk halaman + inisialisasi scroll reveal (components/ScrollReveal.js).
export default function Template({ children }) {
  return (
    <>
      <div className="page-transition">{children}</div>
      <ScrollReveal />
    </>
  );
}
