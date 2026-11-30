import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pulimi Hadassah Kiran | Computer Science & Software Developer",
  description: "Official portfolio and private admin CMS of Pulimi Hadassah Kiran.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#101114",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#101114] text-[#F5F5F5] overflow-x-hidden w-full selection:bg-violet-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
