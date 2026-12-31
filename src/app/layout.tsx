import type { Metadata } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionPrefsProvider } from "@/lib/motion-prefs";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Nav } from "@/components/layout/Nav";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NICK CAV — DJ / Producer",
  description:
    "NICK CAV is a Columbia based DJ and producer. Show dates, releases, and media.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-ink text-bone antialiased">
        <MotionPrefsProvider>
          <IntroLoader />
          <GrainOverlay />
          <CustomCursor />
          <Nav />
          {children}
        </MotionPrefsProvider>
      </body>
    </html>
  );
}
