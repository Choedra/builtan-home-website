import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { business } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const description =
  "Carpentry, roofing, painting, tiling, paving and general maintenance for homes across Perth. We measure before we quote.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.name} | Construction and maintenance in Perth`,
    template: `%s | ${business.name}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: business.legalName,
    title: `${business.name} | Construction and maintenance in Perth`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#313b35",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={archivo.variable}>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
