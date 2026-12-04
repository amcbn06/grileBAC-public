import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { cookies } from "next/headers";
import "katex/dist/katex.min.css";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-serif" });

export const metadata: Metadata = {
  title: "grileBAC",
  description: "Grile pentru BAC: biologie și matematică",
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#151514" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // tema aleasă în pagina Cont; fără alegere urmează sistemul
  const theme = (await cookies()).get("theme")?.value;
  return (
    <html
      lang="ro"
      className={`${sans.variable} ${serif.variable}`}
      data-theme={theme === "light" || theme === "dark" ? theme : undefined}
    >
      <body>{children}</body>
    </html>
  );
}
