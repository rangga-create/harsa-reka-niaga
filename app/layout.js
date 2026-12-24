import "./globals.css";
import LanguageToggle from "../components/LanguageToggle";

export const metadata = {
  title: {
    default: "Harsa Reka Niaga",
    template: "%s | Harsa Reka Niaga",
  },
  description: "Harsa Reka Niaga - Trusted Sourcing & Trade Partner",
};

// Font global: gabungan dari semua halaman versi HTML asli
// (DM Sans, Manrope, Playfair Display, Fraunces, Plus Jakarta Sans).
const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="scroll-progress" aria-hidden="true" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={FONTS_HREF} rel="stylesheet" />
        {children}
        <LanguageToggle />
      </body>
    </html>
  );
}
