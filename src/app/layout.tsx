import Script from "next/script";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackToTop, CursorGlow, ScrollProgress } from "@/components/Extras";
import SitePreloader from "@/components/Preloader";

/* One brand typeface everywhere: Poppins. The three CSS variables are kept
   so existing font-display / font-body / font-serifit classes all resolve to it. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://budgetree.in"),
  title: {
    // Same home title as the old budgetree.in so rankings carry over
    default: "Intelligent Rewards, Loyalty & Payout Automation Platform | SaaS Solutions India",
    template: "%s | Budgetree",
  },
  description:
    "Budgetree offers rewards, loyalty and payout automation for businesses across industries - launch reward campaigns, channel loyalty and QR cashback, send payouts via UPI and bank transfer, and integrate gift card, travel, gold and bill payment APIs.",
  keywords: [
    "loyalty program company India",
    "channel loyalty",
    "dealer loyalty program",
    "retailer loyalty",
    "influencer loyalty",
    "reward store",
    "redemption portal",
    "QR cashback",
    "UPI cashback",
    "payout API",
    "gift card API",
    "corporate gifting",
    "fintech app development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Budgetree",
    locale: "en_IN",
    url: "https://budgetree.in",
    images: [{ url: "/images/budgetree-logo.png" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/images/budgetree-logo.png" },
};

const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Budgetree Technology Pvt. Ltd.",
  alternateName: "Budgetree",
  url: "https://budgetree.in",
  logo: "https://budgetree.in/images/budgetree-logo.png",
  foundingDate: "2019",
  email: "sales@budgetree.in",
  telephone: "+91-91939-11100",
  address: { "@type": "PostalAddress", addressLocality: "Greater Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  memberOf: { "@type": "Organization", name: "FinTech Association for Consumer Empowerment (FACE)" },
};

const themeInit = `(function(){try{var t=localStorage.getItem('bt-theme');if(t==='light'||(!t&&window.matchMedia('(prefers-color-scheme: light)').matches)){document.documentElement.classList.add('light')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
      </head>
      <body
        className={poppins.variable}
      >
        <SitePreloader />
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
        <Script src="/budgetree-assistant.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
