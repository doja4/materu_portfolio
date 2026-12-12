import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import PwaRegister from "@/components/pwa-register";
import { FilmStage } from "@/components/film-link";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gervas Materu | Computer Engineer & Developer",
  description:
    "Personal portfolio of Gervas Materu, a Computer Engineering student and Full-Stack Developer passionate about software development and intelligent systems.",
  keywords: [
    "Gervas Materu",
    "Computer Engineering",
    "Full-Stack Developer",
    "Software Development",
    "Machine Learning",
    "Tanzania",
  ],
  applicationName: "Materu",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Materu",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/brand/materu-app-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/materu-app-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/materu-apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#171411",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body>
        {children}
        <FilmStage />
        <PwaRegister />
      </body>
    </html>
  );
}
