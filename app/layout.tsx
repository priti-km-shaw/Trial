import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alex Johnson | Full Stack Developer Portfolio",
  description:
    "Full Stack Developer specializing in React, Next.js, and immersive 3D web experiences. View my projects and get in touch.",
  keywords: ["developer", "portfolio", "react", "nextjs", "fullstack", "3d", "webgl"],
  openGraph: {
    title: "Alex Johnson | Full Stack Developer",
    description: "Crafting digital experiences that inspire",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
