import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Flow Mint — Fast. Safe. Simple. Diagram as code, without the code.",
  description:
    "Flow Mint turns plain English, SQL, JSON and Markdown into live diagrams. Prompt to flowchart, sequence diagram and ERD in seconds — export PNG, SVG or PDF and share with a link.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
