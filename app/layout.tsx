import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PickleHausTT — Indoor Pickleball in Chaguanas | Website Concept",
  description:
    "Where sport meets social. A prospective website concept for PickleHausTT, an indoor pickleball club in Chaguanas, Trinidad and Tobago, by RS Tech Group. Includes an interactive court-booking demonstration.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#14283D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-TT" className={`${archivo.variable} ${inter.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
