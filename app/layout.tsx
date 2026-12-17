import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kamran Mobile Store — Mobiles & Accessories in Pakistan",
  description:
    "Mobile phones, earbuds, smart watches, chargers aur covers — best prices, Cash on Delivery, WhatsApp order. Kamran Mobile Store, Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
