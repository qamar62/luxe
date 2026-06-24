import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Luxe By Rahmah — Pakistani Stitched Suits for Women",
  description:
    "Luxe By Rahmah offers exquisite ready-to-wear Pakistani stitched suits for women. Premium fabrics, elegant designs, delivered to your door.",
  keywords: [
    "Pakistani stitched suits",
    "women suits",
    "ready to wear",
    "Luxe By Rahmah",
    "luxury lawn",
    "formal wear",
  ],
  openGraph: {
    title: "Luxe By Rahmah — Pakistani Stitched Suits for Women",
    description:
      "Exquisite ready-to-wear Pakistani stitched suits. Premium fabrics, elegant designs.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
