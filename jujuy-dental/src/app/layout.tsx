import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { clinicData } from "@/data/clinicData";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(clinicData.siteUrl),
  title: `${clinicData.name} | Odontología en San Salvador de Jujuy`,
  description: clinicData.copy.hero.subtitle,
  icons: { icon: "/media/brand/logo-mark.png" },
  openGraph: { title: clinicData.name, description: clinicData.copy.hero.subtitle, locale: "es_AR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0F5C59" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinicData.name,
    telephone: clinicData.contact.phone,
    address: { "@type": "PostalAddress", streetAddress: clinicData.contact.address, addressRegion: "Jujuy", addressCountry: "AR" },
    sameAs: [clinicData.contact.instagramUrl],
  };
  return (
    <html lang="es-AR" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
