"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import {
  getConsentState,
  CONSENT_EVENT_NAME,
  CookieConsentState,
} from "@/lib/consent";

export function ConsentScript() {
  const [consent, setConsent] = useState<CookieConsentState | null>(null);

  useEffect(() => {
    // Read current consent state on mount
    setConsent(getConsentState());

    // Listen to real-time consent updates
    const handleConsentUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<CookieConsentState>;
      if (customEvent.detail) {
        setConsent(customEvent.detail);
      }
    };

    window.addEventListener(CONSENT_EVENT_NAME, handleConsentUpdate);
    return () => {
      window.removeEventListener(CONSENT_EVENT_NAME, handleConsentUpdate);
    };
  }, []);

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  const allowAnalytics = Boolean(consent?.analytics && gaId);
  const allowMarketing = Boolean(consent?.marketing && metaPixelId);

  return (
    <>
      {/* Google Analytics 4 – Gated by Analytics Consent */}
      {allowAnalytics && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                page_path: window.location.pathname,
                anonymize_ip: true
              });
            `}
          </Script>
        </>
      )}

      {/* Meta Pixel – Gated by Marketing Consent */}
      {allowMarketing && metaPixelId && (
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
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
