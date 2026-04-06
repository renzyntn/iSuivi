import type { Metadata } from "next";
import { Poppins, Geist } from "next/font/google";
import "./globals.css";

import Header from "./components/Header";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "iSuivi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(poppins.className, "font-sans", geist.variable)}
    >
      <body>
        <Header />
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}
