import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "M.Sc. Digital Technology student at Ostfalia University building Python, AI/ML and IoT projects. Seeking Werkstudent roles in AI / Machine Learning engineering.";

export const metadata: Metadata = {
  metadataBase: new URL("https://krunal-018.vercel.app"),
  title: "Krunal Kaklotar · AI, ML & Intelligent Systems",
  description,
  authors: [{ name: "Krunal Kaklotar" }],
  openGraph: {
    title: "Krunal Kaklotar · AI, ML & Intelligent Systems",
    description,
    url: "/",
    siteName: "Krunal Kaklotar",
    images: [{ url: "/images/profile.jpg", alt: "Krunal Kaklotar" }],
    type: "website",
  },
  twitter: { card: "summary", title: "Krunal Kaklotar", description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
