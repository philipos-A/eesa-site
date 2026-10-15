import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Noto_Sans_Ethiopic } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { QuickFindProvider } from "@/components/quick-find";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Intro } from "@/components/intro";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const ethiopic = Noto_Sans_Ethiopic({ variable: "--font-ethiopic", subsets: ["ethiopic"] });

export const metadata: Metadata = {
  title: "Harvard EESA | Eritrean and Ethiopian Students Association",
  description:
    "The Eritrean and Ethiopian Students Association at Harvard College shares Habesha culture with campus and Boston: buna, the Ethio-Jazz Soirée, holidays, and community.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0c120e" },
  ],
};

// Runs before first paint: queue the opening sequence on the first visit of a session.
const introScript = `try{if(!sessionStorage.getItem('eesa-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro');setTimeout(function(){var h=document.documentElement;if(h.classList.contains('intro')){h.classList.remove('intro');dispatchEvent(new Event('intro:done'))}},6000)}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      suppressHydrationWarning
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${ethiopic.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-[100dvh] flex-col">
        <a href="#main" className="sr-only z-[90] rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <MotionProvider>
        <SmoothScroll>
          <QuickFindProvider>
            <Intro />
            <SiteNav />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </QuickFindProvider>
        </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
