import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Цифровая безопасность — Интерактивное пособие для школьников",
  description: "Интерактивное методическое пособие по информационной безопасности и медиабезопасности для школьников. Фишинг, мошенничество, кибербезопасность, защита персональных данных.",
  keywords: ["кибербезопасность", "информационная безопасность", "фишинг", "мошенничество", "школьники", "Челябинск", "медиабезопасность", "цифровая грамотность"],
  authors: [{ name: "Помаркова Л.В., МБОУ Школа-интернат спортивного профиля г.Челябинска" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛡️</text></svg>",
  },
  openGraph: {
    title: "Цифровая безопасность — Интерактивное пособие для школьников",
    description: "Интерактивное методическое пособие по информационной безопасности для школьников",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
