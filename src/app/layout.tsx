import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["200", "300", "400", "500"],
});

export const metadata: Metadata = {
  title: "MOVSUR",
  description: "СОЗДАЮ ТО, ЧЕГО ВЧЕРА ЕЩЕ НЕ СУЩЕСТВОВАЛО",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} antialiased font-sans`}>
      <body className="bg-black-100 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
