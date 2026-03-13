import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { ThemeProvider } from "@/components/shared/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://superteam-my.vercel.app"),
  title: {
    default: "Superteam Malaysia | The Home for Solana Builders in Malaysia",
    template: "%s | Superteam Malaysia",
  },
  description:
    "The home for Solana builders in Malaysia. Connect, build, and grow with the Malaysian Web3 community through events, bounties, grants, and more.",
  keywords: [
    "Superteam",
    "Malaysia",
    "Solana",
    "Web3",
    "Blockchain",
    "Crypto",
    "Community",
    "Builders",
    "Hackathon",
    "Bounties",
  ],
  authors: [{ name: "Superteam Malaysia" }],
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "https://superteam-my.vercel.app",
    siteName: "Superteam Malaysia",
    title: "Superteam Malaysia | The Home for Solana Builders",
    description:
      "Connect, build, and grow with the Malaysian Web3 community.",
    images: [
      {
        url: "/images/og/og-default.png",
        width: 1200,
        height: 630,
        alt: "Superteam Malaysia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@SuperteamMY",
    creator: "@SuperteamMY",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} ${inter.variable} antialiased`}>
        <ThemeProvider>
          <a href="#main-content" className="skip-to-content">
            Skip to content
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
