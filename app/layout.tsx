import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageLoader from "@/components/PageLoader";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Malo Malo BBQ — Swahili Cuisine, Kilimani Nairobi",
  description: "24-hour Swahili BBQ restaurant in Kilimani, Nairobi. Table reservations, catering, and M-Pesa deposits.",
  icons: {
    icon: "/malomalo.jpg",
    shortcut: "/malomalo.jpg",
    apple: "/malomalo.jpg",
  },
  openGraph: {
    siteName: "Malo Malo BBQ",
    title: "Malo Malo BBQ — Swahili Cuisine",
    description: "24-hour Swahili BBQ restaurant in Kilimani, Nairobi.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col page-bg antialiased selection:bg-gold selection:text-brown">
        <PageLoader />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
