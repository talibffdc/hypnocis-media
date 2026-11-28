import { NextResponse } from "next/server";
import { FALLBACK_RATES } from "@/lib/rates";

export const revalidate = 43200; // 12 hours in seconds

export async function GET() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/INR", {
      next: { revalidate: 43200 },
    });

    if (!res.ok) {
      throw new Error(`Rates API returned status ${res.status}`);
    }

    const data = await res.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid rates data structure");
    }

    const relevantRates: Record<string, number> = {
      INR: 1,
      USD: data.rates.USD || FALLBACK_RATES.USD,
      AED: data.rates.AED || FALLBACK_RATES.AED,
      GBP: data.rates.GBP || FALLBACK_RATES.GBP,
      EUR: data.rates.EUR || FALLBACK_RATES.EUR,
      SGD: data.rates.SGD || FALLBACK_RATES.SGD,
      AUD: data.rates.AUD || FALLBACK_RATES.AUD,
      CAD: data.rates.CAD || FALLBACK_RATES.CAD,
    };

    const dateStr = data.time_last_update_utc
      ? new Date(data.time_last_update_utc).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });

    return NextResponse.json(
      {
        rates: relevantRates,
        date: dateStr,
        source: "open.er-api.com",
        fallback: false,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
        },
      }
    );
  } catch (err) {
    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    return NextResponse.json(
      {
        rates: FALLBACK_RATES,
        date: today,
        source: "cached baseline",
        fallback: true,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600",
        },
      }
    );
  }
}
