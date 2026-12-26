import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const font = Inter({ subsets: ["latin"], variable: "--font" });
export const metadata: Metadata = { title: "UQ: Entrepreneurs Quotient" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.variable}><body>{children}</body></html>;
}
