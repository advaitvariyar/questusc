import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quest USC",
  description: "Plan your day at the USC!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
