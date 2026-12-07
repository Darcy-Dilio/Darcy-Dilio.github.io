import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, M_PLUS_Rounded_1c } from "next/font/google";

import "./globals.css";

const rounded = M_PLUS_Rounded_1c({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-rounded",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono-ui",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Darcy Dilio · Wii Menu",
  description:
    "A developer portfolio you navigate like a Nintendo Wii Menu — channels instead of sections, a Wii Remote pointer, and a lot of small details.",
  applicationName: "Darcy's Wii Menu",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e9edef",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${rounded.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
