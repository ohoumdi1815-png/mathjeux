import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { AnimatedBg } from "@/components/ui/animated-bg";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MathJeux - Apprends les maths en t'amusant !",
  description: "Jeux éducatifs de mathématiques pour le primaire au Maroc. Du CP au CM2, apprends en jouant !",
  icons: { icon: '/icon.svg' },
  manifest: '/manifest.json',
  appleWebApp: { capable: true, title: 'MathJeux', statusBarStyle: 'default' },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AnimatedBg />
        <Header />
        <main className="relative z-10 mx-auto max-w-6xl px-4 py-6">
          {children}
        </main>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              borderRadius: '16px',
              padding: '12px 20px',
              fontSize: '14px',
              fontWeight: 600,
            },
          }}
        />
      </body>
    </html>
  );
}
