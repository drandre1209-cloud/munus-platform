import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUNUS — The Intelligent Service-Dispatch Network",
  description:
    "Find the right service provider, agree on a price, and coordinate the job with MUNUS."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
