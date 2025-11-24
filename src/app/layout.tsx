import type { Metadata } from "next";
import "./globals.css";
import { CookieConsent } from '@/components/legal/CookieConsent';
import { Analytics } from '@/components/analytics/Analytics';

export const metadata: Metadata = {
  title: "Chal Saathi - Never miss an adventure",
  description: "The ultimate travel companion platform for Gen Z, students, and backpackers. Find your travel buddy today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
