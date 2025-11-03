import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cannonRegular = localFont({
  src: [
    { path: '../public/fonts/Cannon-Regular.ttf', weight: '400', style: 'normal' },
  ],
  variable: '--font-cannon-regular',
  display: 'swap',
});

const cannonBlack = localFont({
  src: [
    { path: '../public/fonts/Cannon-Black.ttf', weight: '900', style: 'normal' },
  ],
  variable: '--font-cannon-black',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: [
    { path: '../public/fonts/JetBrainsMono-Light.ttf', weight: '300', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-Medium.ttf', weight: '500', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "julsalim.",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cannonRegular.variable} ${cannonBlack.variable} ${jetbrainsMono.variable} antialiased snap-y snap-mandatory`}
      >
        {children}
      </body>
    </html>
  );
}
