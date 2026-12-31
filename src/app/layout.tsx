import type { Metadata } from "next";
import { Anton, Kaushan_Script, Overpass_Mono, Public_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionPrefsProvider } from "@/lib/motion-prefs";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

// Sets the state name on the card.
const kaushanScript = Kaushan_Script({
  variable: "--font-kaushan-script",
  weight: "400",
  subsets: ["latin"],
});

const overpassMono = Overpass_Mono({
  variable: "--font-overpass-mono",
  subsets: ["latin"],
  preload: false,
});

// Used by the admin pages only, so they aren't preloaded for visitors.
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  preload: false,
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
    <html
      lang="en"
      className={`${publicSans.variable} ${kaushanScript.variable} ${overpassMono.variable} ${anton.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-ink text-bone antialiased">
        <MotionPrefsProvider>{children}</MotionPrefsProvider>
      </body>
    </html>
  );
}
