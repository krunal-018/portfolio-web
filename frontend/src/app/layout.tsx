import type { Metadata, Viewport } from "next";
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

const title = "Krunal Kaklotar · AI, ML & Intelligent Systems";

// The share image comes from app/opengraph-image.tsx and the favicon from app/icon.tsx.
export const metadata: Metadata = {
  metadataBase: new URL("https://krunal-018.vercel.app"),
  title,
  description,
  authors: [{ name: "Krunal Kaklotar", url: "https://krunal-018.vercel.app" }],
  keywords: ["Krunal Kaklotar", "Werkstudent", "AI", "Machine Learning", "Python", "IoT", "Ostfalia", "Digital Technology"],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Krunal Kaklotar",
    locale: "en_US",
    type: "profile",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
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
