import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import type { Content } from "./content";
import "../app/globals.css";

const font = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font" });

export const viewport: Viewport = { themeColor: "#f7b200" };

export const buildMetadata = (t: Content, path: string): Metadata => ({
  metadataBase: new URL("https://caue-grassi.vercel.app"),
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: path, languages: { en: "/", "pt-BR": "/pt", "x-default": "/" } },
});

export function Document({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
