import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

// One variable family for everything: the width axis goes from the tall, narrow display cut to normal text.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dev-frame.vercel.app";
const title = "Sandro Ramírez — Full Stack & Mobile Developer";
const description =
  "Full Stack and Mobile Developer building web and mobile products with Flutter, Next.js, TypeScript and Node.js. Open to new opportunities.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sandro Ramírez",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  keywords: ["Flutter", "Dart", "Next.js", "React", "TypeScript", "Node.js", "Mobile Developer", "Full Stack Developer", "Portfolio"],
  authors: [{ name: "Sandro Ramírez" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0e14",
};

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var t=s==="light"||s==="dark"?s:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}})()`;

// The logo intro plays once per session; this hides it before paint on later visits so it never flashes.
const introScript = `(function(){try{if(sessionStorage.getItem("intro-seen"))document.documentElement.dataset.intro="seen"}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-logo-intro],[data-ride-doors]{display:none}[data-ride],[data-ride-frame],[data-ride-scene]{position:relative!important;height:auto!important;visibility:visible!important}[data-ride-scene]{min-height:100svh}[data-ride] *{animation:none!important}`}</style>
        </noscript>
      </head>
      <body className={archivo.variable}>
        <LanguageProvider>
          <main>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
