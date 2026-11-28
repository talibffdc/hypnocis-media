export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  thumbGradient: string;
}

export interface BlogContent {
  tag: string;
  title: string;
  subtitle: string;
  posts: BlogPost[];
}

export const blogContent: BlogContent = {
  tag: "Latest from the blog",
  title: "Insights to help you grow",
  subtitle:
    "Practical perspectives on digital marketing, measurement, conversion, and customer acquisition.",
  posts: [
    {
      slug: "roas-cpl-cac",
      title: "ROAS, CPL and CAC: the three numbers every business should track",
      category: "Metrics",
      date: "2026-11-23",
      readTime: "4 min read",
      excerpt:
        "Clicks and likes are easy to count. These three numbers tell you whether your marketing is actually making money.",
      thumbGradient: "linear-gradient(135deg, #0F2342, #1E3A8A)",
      paragraphs: [
        "Most dashboards are full of numbers: impressions, reach, clicks, likes. They are easy to measure, but they do not tell you whether your marketing is working. Three numbers do: ROAS, CPL and CAC.",
        "ROAS: how much sales each rupee of ads brings\n\nROAS (return on ad spend) is the revenue your ads generate divided by what you spent on them.\n\nFor example, if you spend ₹10,000 on ads and those ads bring ₹40,000 in sales, your ROAS is 4. (This is an illustration, not a benchmark.)\n\nA high ROAS does not automatically mean profit. What matters is your break-even ROAS, which is 1 divided by your profit margin. If your margin is 25%, you need a ROAS of 4 just to break even on the ad spend. If your margin is 50%, a ROAS of 2 breaks even.",
        "CPL: what a lead costs you\n\nCPL (cost per lead) is your ad spend divided by the number of leads you received. If you spend ₹20,000 and get 80 leads, your CPL is ₹250.\n\nCPL is useful for businesses that close sales after an enquiry, such as real estate, travel, education and services. But a cheap lead is not always a good lead. Always look at CPL together with lead quality: how many leads answer the phone, show up, or buy.",
        "CAC: what a customer costs you\n\nCAC (customer acquisition cost) is your total sales and marketing cost divided by the number of new customers you won in the same period. It includes ad spend, agency or team costs and tools, not only the ads.\n\nCAC is the number that decides whether your business can grow. If a customer brings you less profit over their lifetime than they cost to acquire, growing faster only loses money faster.",
        "Common mistakes\n\n• Judging ads on clicks or likes instead of revenue and leads that turn into sales.\n• Ignoring margin, returns and discounts when calculating ROAS.\n• Celebrating a low CPL without checking whether those leads ever buy.\n• Comparing numbers across different periods, products or channels without context.\n• Changing campaigns every day and never giving them time to show a pattern.",
        "How to use these numbers\n\nPick a time period, such as one week or one month. Write down your spend, leads, new customers and revenue. Calculate ROAS, CPL and CAC, and compare them with your break-even point. Review them regularly, and change one thing at a time so you know what made the difference.\n\nIf you want to calculate your ROAS and break-even point right now, try our free ROAS calculator. If you would like a second pair of eyes on your numbers, ask us for a free account audit.",
      ],
    },
    {
      slug: "website-not-converting",
      title: "8 reasons your website is not turning visitors into enquiries",
      category: "Website",
      date: "2026-11-23",
      readTime: "4 min read",
      excerpt:
        "Traffic is only half of the job. If visitors leave without contacting you, check these eight things first.",
      thumbGradient: "linear-gradient(135deg, #064E3B, #0F766E)",
      paragraphs: [
        "You can spend on ads and get plenty of visitors, and still get very few enquiries. When that happens, the problem is often the website, not the traffic. Here are eight things to check.",
        "1. The headline does not say what you do\nWithin a few seconds, a visitor should know what you offer, who it is for and what to do next. A clever slogan that explains nothing makes people leave.",
        "2. The site is slow on mobile\nMost visitors arrive on a phone. Heavy images, too many scripts and slow hosting make pages load slowly, and people do not wait. Test your site on a mobile connection, not only on office Wi-Fi.",
        "3. There is no clear next step\nEvery page should have one main action: call, WhatsApp, book a consultation or request a quote. If a visitor has to hunt for the button, many will not.",
        "4. The form asks for too much\nLong forms reduce submissions. Ask only for what you need to follow up, usually name, phone or email, and a short message. You can ask for more details on the first call.",
        "5. It is hard to reach you quickly\nMany customers prefer a quick message to a form. A visible phone number and a WhatsApp button make it easy to start a conversation, especially on mobile.",
        "6. Visitors do not see a reason to trust you\nShow real proof: genuine client work, clear contact details, your company name and address, and policies that are easy to find. Do not use claims or reviews you cannot back up.",
        "7. You are not tracking what happens\nIf you do not track form submissions, calls and WhatsApp clicks, you cannot tell which pages and campaigns bring enquiries. Set up conversion tracking before you spend more on ads, and respect your visitors' cookie choices.",
        "8. The page does not match the ad\nIf your ad promises one thing and the page shows something else, visitors leave. The headline and offer on the landing page should match what brought the person there.",
        "Where to start\nOpen your own site on your phone and try to enquire as a first-time visitor. Note every point where you hesitate. Fix the biggest friction first, then measure again.\n\nIf you would like us to look at your website and ad accounts, request a free account audit.",
      ],
    },
    {
      slug: "meta-ads-checklist",
      title: "A practical checklist before you spend on Meta ads",
      category: "Meta Ads",
      date: "2026-11-23",
      readTime: "4 min read",
      excerpt:
        "Good Meta campaigns are mostly decided before you press publish. Use this checklist to start on firmer ground.",
      thumbGradient: "linear-gradient(135deg, #1E3A8A, #2563EB)",
      paragraphs: [
        "Meta ads can bring enquiries and sales, but many campaigns struggle because of avoidable problems that exist before the ad even goes live. Use this checklist before you spend.",
        "1. Define one clear goal\nDecide what success looks like: leads, calls, WhatsApp chats or sales. Different goals need different campaign setups. A campaign trying to do everything usually does nothing well.",
        "2. Set up tracking first\nMake sure your website tracks the actions that matter, such as form submissions, WhatsApp clicks and purchases. Without tracking, Meta cannot learn who to show your ads to, and you cannot judge results. Collect tracking data in line with your cookie consent and privacy policy.",
        "3. Prepare the offer and the landing page\nAds send people to something. That page should match the ad, load quickly on mobile, state the offer clearly and make the next step obvious. Sending every click to a generic homepage wastes budget.",
        "4. Choose audiences simply\nStart with a few clear audiences, based on location, interests and people who already know your brand, rather than many tiny ones. Let the platform have enough data to learn before you judge a campaign.",
        "5. Make several creatives, not one\nTest a small set of different images, videos and messages. Use real photos and clear language, and show the offer within the first moments. Creative quality often matters more than fine targeting.",
        "6. Set a realistic budget and be patient\nA budget that is too small cannot gather enough results to learn from. Also avoid changing the campaign every day, because constant changes reset learning. Review on a fixed schedule instead.",
        "7. Plan how you will handle leads\nAds create enquiries, but your response decides whether they become customers. Decide who follows up, how quickly, and on which channel. A lead that waits a long time is often a lost lead.",
        "8. Follow the rules\nMeta has advertising policies, with stricter rules for areas such as health, finance and real estate. Review them, and avoid claims you cannot prove. Platform policies change, so check the current version.",
        "9. Review and report on a routine\nLook at the same numbers every week: spend, leads, cost per lead, and what happened to those leads. Keep notes of what you changed so you can see what worked.\n\nIf you would like help planning or reviewing your Meta campaigns, request a free account audit.",
      ],
    },
  ],
};
