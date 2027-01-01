import type { Metadata } from "next";
import {
  Bitter,
  Caveat,
  Fira_Code,
  Handlee,
  Indie_Flower,
  Open_Sans,
  Playpen_Sans,
  Plus_Jakarta_Sans,
  Shantell_Sans,
  Source_Code_Pro,
} from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const primarySans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code-pro",
  display: "swap",
});

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

const indieFlower = Indie_Flower({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-indie-flower",
  display: "swap",
});

const handlee = Handlee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handlee",
  display: "swap",
});

const playpenSans = Playpen_Sans({
  subsets: ["latin"],
  variable: "--font-playpen-sans",
  display: "swap",
});

const shantellSans = Shantell_Sans({
  subsets: ["latin"],
  variable: "--font-shantell-sans",
  display: "swap",
});

const fontVariables = [
  primarySans.variable,
  firaCode.variable,
  openSans.variable,
  caveat.variable,
  sourceCodePro.variable,
  bitter.variable,
  indieFlower.variable,
  handlee.variable,
  playpenSans.variable,
  shantellSans.variable,
].join(" ");

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.title}`,
  description:
    "Personal portfolio of Siddhant Prasad, an AI Engineer based in Bengaluru, India building AI-powered products, agents, and full-stack web applications.",
  icons: {
    icon: [{ url: "/images/favicon-circle.svg", type: "image/svg+xml" }],
    shortcut: "/images/favicon-circle.svg",
    apple: "/images/siddhant_avatar.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
