import type { Metadata } from "next";
import { Inter, Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/chatbot/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SkinGlow Premium | Luxury Dermatology & Skincare",
  description:
    "Advanced, personalized skincare treatments with world-class care. Reveal your natural glow with our expert dermatology team. Serving patients with 10+ years of experience.",
  keywords: [
    "best dermatologist",
    "skin clinic",
    "acne treatment",
    "laser skin rejuvenation",
    "anti-aging therapy",
    "hydrafacial",
    "pigmentation correction",
    "luxury skincare",
  ],
  openGraph: {
    title: "SkinGlow Premium | Reveal Your Natural Glow",
    description:
      "Advanced, personalized skincare treatments with world-class care.",
    type: "website",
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
      className={`${inter.variable} ${poppins.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans" suppressHydrationWarning>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
