import type { Metadata } from "next";
import { Inter, Playfair_Display, Space_Grotesk, Bebas_Neue, Merriweather, Poppins, DM_Sans, Source_Sans_3, Open_Sans, Lato, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair-display", weight: ["400", "700"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], variable: "--font-bebas-neue", weight: "400" });
const merriweather = Merriweather({ subsets: ["latin"], variable: "--font-merriweather", weight: ["400", "700"] });
const poppins = Poppins({ subsets: ["latin"], variable: "--font-poppins", weight: ["400", "600", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const sourceSans3 = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans-3" });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" });
const lato = Lato({ subsets: ["latin"], variable: "--font-lato", weight: ["400", "700"] });
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "PageCraft - AI Landing Page Generator",
  description: "Build beautiful landing pages in minutes with AI-powered content generation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfairDisplay.variable} ${spaceGrotesk.variable} ${bebasNeue.variable} ${merriweather.variable} ${poppins.variable} ${dmSans.variable} ${sourceSans3.variable} ${openSans.variable} ${lato.variable} ${roboto.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
