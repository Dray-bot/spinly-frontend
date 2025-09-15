import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spinly Laundry Service",
  description: "Professional laundry & delivery service in Bryan, College Station, Texas.",
  openGraph: {
    title: "Spinly Laundry Service",
    description: "Professional laundry & delivery service in Bryan, College Station, Texas.",
    url: "/img/spinly.png",
    siteName: "Spinly Laundry",
    images: [
      {
        url: "/img/spinly.png",
        width: 1200,
        height: 630,
        alt: "Spinly Laundry Service",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spinly Laundry Service",
    description: "Professional laundry & delivery service in Bryan, College Station, Texas.",
    images: ["/img/spinly.png"], // Replace with your actual image
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
