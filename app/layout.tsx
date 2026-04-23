import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verdana",
  description: "Agac diken ve ormanlari temizleyen bir organizasyon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
