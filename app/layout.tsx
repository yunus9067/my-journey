import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { APP_NAME } from "@/config/constants";
import { seasonBootstrap } from "@/lib/seasons";
import { SeasonProvider } from "@/components/season-provider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { DeskCustomizationProvider } from "@/components/desk-customization-provider";
import "./globals.css";
import "./desk.css";
import "./journey.css";
import "./seasons.css";
import "./language.css";
import "./welcome.css";

const jakarta = localFont({
  src: [
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: APP_NAME,
  applicationName: APP_NAME,
  description: `${APP_NAME} adalah buku journey untuk kegiatan, jadwal belajar, dan catatan harianmu.`,
  appleWebApp: { capable: true, title: APP_NAME },
  openGraph: { title: APP_NAME, siteName: APP_NAME },
  twitter: { title: APP_NAME },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#FAF9F6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: seasonBootstrap }} /></head>
    <body className={jakarta.className}><LanguageProvider><SeasonProvider><DeskCustomizationProvider>{children}</DeskCustomizationProvider></SeasonProvider></LanguageProvider></body></html>;
}
