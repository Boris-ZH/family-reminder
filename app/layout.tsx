import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NewYearGarland from "@/components/new-year/garland";
import NewYearSnow from "@/components/new-year/snowfall";
import "./globals.css"; // 👈 Без этой строки стили не работают!

const newYearEffects = process.env.NEXT_PUBLIC_NEWYEAR_EFFECTS !== "off";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Семейный календарь",
  description: "Напоминалка для семьи",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.png", // 👈 Для браузеров и Android
    apple: "/icon.png", // 👈 Для iOS
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* 🎄 Новогодние эффекты: снег и гирлянда поверх фона, но под модалками */}
        {newYearEffects && (
          <>
            <NewYearSnow />
            <NewYearGarland />
          </>
        )}
        {children}
      </body>
    </html>
  );
}
