import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { readPublicCmsData } from "@/lib/cms";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Aethera Studio — Digital Agency, Software & AI Automation",
    template: "%s | Aethera Studio",
  },
  description:
    "We build brands, digital products, 3D visuals, and intelligent AI automation solutions that help businesses grow, connect, and stand out.",
  keywords: [
    "digital agency",
    "branding and brand design",
    "website and software development",
    "3D product visualization",
    "AI automation and chatbots",
    "digital marketing",
  ],
  openGraph: {
    title: "Aethera Studio — Transforming Ideas Into Powerful Digital Experiences",
    description:
      "Branding, custom software, 3D visualization, video production, and AI automation.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await readPublicCmsData();

  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-indigo-500/30 selection:text-indigo-900 dark:selection:text-white">
        <ThemeProvider>
          <Navbar brandName={cms.site.brandName} />
          <main className="flex-1">{children}</main>
          <Footer site={cms.site} services={cms.services} />
          <WhatsAppFloat whatsappNumber={cms.site.whatsappNumber} />
        </ThemeProvider>
      </body>
    </html>
  );
}
