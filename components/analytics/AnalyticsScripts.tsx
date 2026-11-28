"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { getConsentState, CONSENT_EVENT_NAME, CookieConsentState } from "@/lib/consent";

export function AnalyticsScripts() {
  const [consent, setConsent] = useState<CookieConsentState | null>(null);

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  useEffect(() => {
    // Initial consent read on mount
    setConsent(getConsentState());

    // Listen for live consent updates from Cookie Consent Banner & Manager
    const handleConsentUpdate = () => {
      setConsent(getConsentState());
    };

    window.addEventListener(CONSENT_EVENT_NAME, handleConsentUpdate);
    return () => {
      window.removeEventListener(CONSENT_EVENT_NAME, handleConsentUpdate);
    };
  }, []);

  if (!consent) return null;

  return (
    <>
      {/* 1. Google Analytics 4 (Strictly gated by Analytics Consent) */}
      {consent.analytics && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                page_path: window.location.pathname,
                anonymize_ip: true,
                cookie_flags: 'SameSite=Lax;Secure'
              });
            `}
          </Script>
        </>
      )}

      {/* 2. Meta Pixel (Strictly gated by Marketing Consent) */}
      {consent.marketing && pixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
