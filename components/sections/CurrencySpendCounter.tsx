"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { FALLBACK_RATES } from "@/lib/rates";

const CURRENCIES = ["INR", "USD", "AED", "GBP", "EUR", "SGD", "AUD", "CAD"] as const;
type Currency = (typeof CURRENCIES)[number];

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: "₹",
  USD: "$",
  AED: "AED ",
  GBP: "£",
  EUR: "€",
  SGD: "S$",
  AUD: "A$",
  CAD: "C$",
};

export function CurrencySpendCounter() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [rateDate, setRateDate] = useState<string>("Nov 2026");
  const [sourceAttribution, setSourceAttribution] = useState<string>("open.er-api.com");

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  // Load preferred currency from localStorage if consent is granted
  useEffect(() => {
    if (typeof window !== "undefined") {
      const consent = localStorage.getItem("cookie_consent");
      if (consent === "granted") {
        const saved = localStorage.getItem("preferred_currency") as Currency | null;
        if (saved && CURRENCIES.includes(saved)) {
          setCurrency(saved);
        }
      }
    }

    // Fetch exchange rates from server route handler
    fetch("/api/rates")
      .then((res) => res.json())
      .then((data) => {
        if (data.rates) setRates(data.rates);
        if (data.date) setRateDate(data.date);
        if (data.source) setSourceAttribution(data.source);
      })
      .catch(() => {
        // Fallback already in place
      });
  }, []);

  const handleCurrencyChange = (newCurr: Currency) => {
    setCurrency(newCurr);
    if (typeof window !== "undefined") {
      const consent = localStorage.getItem("cookie_consent");
      if (consent === "granted") {
        localStorage.setItem("preferred_currency", newCurr);
      }
    }
  };

  // Count-up animation (respects prefers-reduced-motion)
  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setCount(50);
      return;
    }

    const duration = 1800;
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(ease * 50);

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setCount(50);
      }
    };

    const animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [isInView]);

  // Compute formatted value
  const getFormattedSpend = () => {
    if (currency === "INR") {
      return `₹${Math.round(count)} Cr+`;
    }

    const BASE_INR = 500_000_000;
    const rate = rates[currency] || FALLBACK_RATES[currency] || 0.0118;
    const totalTargetMillions = (BASE_INR * rate) / 1_000_000;
    const currentMillions = (count / 50) * totalTargetMillions;

    const sym = CURRENCY_SYMBOLS[currency];
    const roundedDown = Math.floor(currentMillions * 10) / 10;
    return `≈ ${sym}${roundedDown.toFixed(1)}M+`;
  };

  return (
    <div ref={ref} className="flex flex-col items-center">
      {/* Spend Metric Output */}
      <div className="text-[36px] sm:text-[42px] md:text-[48px] font-extrabold leading-none tracking-tight">
        {getFormattedSpend()}
      </div>

      <div className="mt-2.5 opacity-90 text-[14px] sm:text-[15px] font-medium tracking-normal">
        Ad spend managed
      </div>

      {/* Accessible Currency Selector Dropdown */}
      <div className="mt-3 flex items-center gap-2">
        <label htmlFor="currency-select" className="sr-only">
          Select Currency
        </label>
        <select
          id="currency-select"
          value={currency}
          onChange={(e) => handleCurrencyChange(e.target.value as Currency)}
          className="bg-white/15 hover:bg-white/25 text-white text-[12px] font-semibold py-1 px-3 rounded-full border border-white/30 focus:outline-none focus:ring-2 focus:ring-white transition-all cursor-pointer"
        >
          {CURRENCIES.map((curr) => (
            <option key={curr} value={curr} className="text-[#0F2342] bg-white">
              {curr}
            </option>
          ))}
        </select>
      </div>

      {/* Compact Rate Caption */}
      {currency !== "INR" && (
        <div className="text-[11px] text-white/75 mt-1.5 font-normal select-none">
          Approximate. Rates updated {rateDate}. Via {sourceAttribution}.
        </div>
      )}
    </div>
  );
}
