import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import "@/styles/globals.css";
import "@/styles/chapters.css";
import { sans, mono } from "@/lib/fonts";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { isLocale, isPublished, publishedLocales } from "@/i18n/config";
import { orgJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => publishedLocales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "BATY — L'immobilier, à la mesure de votre vie", template: "%s · BATY" },
  applicationName: "BATY",
  // Google Search Console ownership (HTML-tag method, URL-prefix property https://baty.ch).
  verification: { google: "T4ZJPtL1APiXtqWASFvWiia7-e9cVvFzMOwqO9-HqYE" },
  formatDetection: { telephone: false },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "48x48" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

const bootstrap = `document.documentElement.classList.add('js');try{if('scrollRestoration' in history)history.scrollRestoration='manual';if(!location.hash){var u=0,t0=Date.now(),top=function(){if(!u&&scrollY>0)scrollTo(0,0)};['wheel','touchstart','keydown','mousedown'].forEach(function(e){addEventListener(e,function(){u=1},{once:true,passive:true})});top();addEventListener('DOMContentLoaded',top);addEventListener('load',function(){top();[50,200,500,1000,1800].forEach(function(d){setTimeout(top,d)})});addEventListener('pageshow',function(e){if(e.persisted)top()});addEventListener('scroll',function(){if(Date.now()-t0<2500)top()},{passive:true})}}catch(e){}setTimeout(function(){if(!window.__rv){document.querySelectorAll('[data-reveal],[data-mask]').forEach(function(e){e.classList.add('is-in')})}},2500);`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || !isPublished(locale)) notFound();
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <html suppressHydrationWarning lang={locale === "fr" ? "fr-CH" : locale} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Script id="baty-bootstrap" strategy="beforeInteractive">{bootstrap}</Script>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <Header />
        <ViewTransition default="page"><main id="contenu">{children}</main></ViewTransition>
        <Footer />
        <RevealObserver />
        <JsonLd data={orgJsonLd} />
        <JsonLd data={websiteJsonLd} />
        {plausible && <Script defer data-domain={plausible} src="https://plausible.io/js/script.tagged-events.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
