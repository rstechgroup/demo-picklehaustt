import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PickleHausTT Website Demo",
  description: "A prospective website concept for PickleHausTT by RS Tech Group.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
