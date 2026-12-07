import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Caveat,
  JetBrains_Mono,
  Outfit,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SafeField — Digital PTW & SIMOPS Safety Platform",
  description:
    "Modern, field-proof Digital Permit-to-Work (ePTW), SIMOPS Conflict Radar, and QR Safety Pass platform for upstream oil and gas operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${bricolageGrotesque.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#FAFAFA] text-[#111827] antialiased selection:bg-[#C6F264] selection:text-[#111827]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
