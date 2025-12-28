import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContextMain from "@/contexts/context";
import Provider from "@/components/Provider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "RAH VISION MINISTRIES",
    template: "%s - Rah Vision Ministries",
  },
  metadataBase: new URL(`${process.env.NEXT_PUBLIC_BASE_URL}`),
  description:
    "RAH Vision Ministries is dedicated to relieving poverty, reducing isolation, and sharing the love of Jesus through compassionate service.",
  keywords: [
    "RAH Vision Ministries",
    "Rah Vision",
    "Christian charity",
    "faith based charity",
    "Christian nonprofit organization",
    "charity organization",
    "church outreach ministry",
    "poverty relief ministry",
    "community outreach",
    "Christian giving",
    "donate to charity",
    "humanitarian ministry",
    "Christian service organization",
    "help the poor",
    "religious charity",
  ],
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="  scroll-smooth" lang="en">
      <body className={`${inter.className}  scroll-smooth overflow-x-hidden `}>
        <ContextMain>
          <Provider>
            <Navbar />
            {children}
            <Footer />
          </Provider>
          <Toaster />
        </ContextMain>
      </body>
    </html>
  );
}
