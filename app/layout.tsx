import type { Metadata, Viewport } from "next";
import { Gveret_Levin, IBM_Plex_Sans_Hebrew, Noto_Serif_Hebrew } from "next/font/google";
import { DemoProvider } from "@/components/Demo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import MobileBar from "@/components/MobileBar";
import Motion from "@/components/Motion";
import SmoothScroll from "@/components/SmoothScroll";
import { INDEXABLE, SITE_URL } from "@/lib/site";
import "./tokens.css";
import "./globals.css";
import "./home.css";
import "./pages.css";
import "./motion.css";

const title = Noto_Serif_Hebrew({ subsets: ["hebrew", "latin"], axes: ["wdth"], variable: "--font-title", display: "swap" });
const text = IBM_Plex_Sans_Hebrew({ subsets: ["hebrew", "latin"], weight: ["400", "500"], variable: "--font-text", display: "swap" });
const hand = Gveret_Levin({ subsets: ["hebrew"], weight: "400", variable: "--font-hand", display: "swap", preload: false, adjustFontFallback: false });

const description = "טיפולי פנים שנועה ארבל מתאימה לעור שלך, בקליניקת בוטיק בתל אביב הישנה. אתר הדגמה של Bashan Digital.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "LUMÉ Skin Studio | טיפולי פנים בתל אביב הישנה", template: "%s | LUMÉ Skin Studio" },
  description,
  openGraph: { type: "website", locale: "he_IL", siteName: "LUMÉ Skin Studio", title: "עור שנראה טוב באור יום", description, url: "/", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "LUMÉ Skin Studio, אתר הדגמה של Bashan Digital" }] },
  twitter: { card: "summary_large_image" },
  robots: { index: INDEXABLE, follow: INDEXABLE },
};
export const viewport: Viewport = { themeColor: "#F8F4EF" };

// לואודר פעם אחת בביקור. רץ לפני הציור הראשון, ובלי סקריפט הלואודר נעלם לבד ב-CSS.
// m: יש תנועה, וההירו מחכה לה (נחשף לבד אחרי 3 שניות אם הסקריפט לא רץ)
const once = `try{var h=document.documentElement;if(matchMedia("(prefers-reduced-motion: no-preference)").matches)h.classList.add("m");if(sessionStorage.lume)h.classList.add("seen");sessionStorage.lume=1}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" data-scroll-behavior="smooth" className={`${title.variable} ${text.variable} ${hand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: once }} /></head>
      <body>
        <SmoothScroll>
        <DemoProvider>
          <div className="loader" aria-hidden="true"><Logo label={false} /><i /></div>
          <a className="skip" href="#main">דלגו לתוכן</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <MobileBar />
          <Motion />
        </DemoProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
