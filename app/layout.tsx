import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kkn-toolkit.app"),
  title: {
    default: "KKN Toolkit — Tools gratis untuk mahasiswa KKN Indonesia",
    template: "%s · KKN Toolkit",
  },
  description:
    "Bikin proker, profil desa, poster penyuluhan, dan sertifikat bulk dalam hitungan menit. Open-source, offline, privacy-first. Untuk mahasiswa KKN dari universitas mana pun.",
  keywords: [
    "KKN",
    "Kuliah Kerja Nyata",
    "mahasiswa Indonesia",
    "proker KKN",
    "profil desa",
    "poster penyuluhan",
    "sertifikat bulk",
  ],
  authors: [{ name: "KKN Toolkit Contributors" }],
  openGraph: {
    title: "KKN Toolkit",
    description:
      "Empat tools gratis untuk mahasiswa KKN dari universitas mana pun. Offline, privacy-first.",
    url: "https://kkn-toolkit.app",
    siteName: "KKN Toolkit",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KKN Toolkit",
    description: "Tools gratis untuk mahasiswa KKN Indonesia.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1310" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-background font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
