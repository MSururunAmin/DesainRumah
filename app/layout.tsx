import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ArchiHome — Studio Arsitektur & Interior Semarang",
  description:
    "Studio desain arsitektur dan interior di Semarang. Merancang ruang yang terasa personal, nyaman dijalani, dan dibuat untuk bertahan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
