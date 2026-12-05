import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY_CONFIG } from "@/data/company";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_CONFIG.contact.websiteUrl),
  title: `${COMPANY_CONFIG.name} — Client Project Portfolio`,
  description:
    "Turning Ideas Into Digital Experiences. Explore selected client websites designed and developed by KLYVA Technologies across Enterprise, Interior Design, and Hospitality.",
  keywords: [
    "KLYVA Technologies",
    "Client Portfolio",
    "Website Development",
    "UI/UX Design",
    "Responsive Web Applications",
    "Custom Software Development",
    "Digital Experiences",
  ],
  openGraph: {
    title: `${COMPANY_CONFIG.name} — Selected Client Works`,
    description:
      "R&D | INNOVATION | TECHNOLOGY — Explore completed client websites and digital experiences crafted by KLYVA Technologies.",
    type: "website",
    siteName: COMPANY_CONFIG.name,
    images: [
      {
        url: "/projects/sri-dhuthi-desktop.png",
        width: 1440,
        height: 900,
        alt: "KLYVA Technologies Client Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_CONFIG.name} — Client Project Portfolio`,
    description:
      "Explore the digital experiences we've designed and developed for businesses across different industries.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#fafbfc] text-[#0b1220] font-sans antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
