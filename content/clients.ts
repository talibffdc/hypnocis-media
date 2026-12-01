export interface ClientBrand {
  slug: string;
  name: string;
  website?: string;
  internalHref?: string;
  hidden: boolean;
  approved: boolean;
  logoPath?: string;
  note?: string;
}

export interface ClientsContent {
  title: string;
  clients: ClientBrand[];
}

export const clientBrands: ClientBrand[] = [
  {
    slug: "go-travelian",
    name: "Go Travelian",
    website: "https://gotravellian.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/go-travelian.png",
  },
  {
    slug: "gpsfdk",
    name: "GPS FDK",
    website: "https://www.gpsfdk.com/home",
    approved: true,
    hidden: false,
    logoPath: "/clients/gpsfdk.webp",
  },
  {
    slug: "maxus-builder",
    name: "Maxus Builder",
    website: "https://www.maxusbuilder.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/maxus-builder.png",
  },
  {
    slug: "go-natural-wellness",
    name: "Go Natural Wellness",
    website: "https://www.gonaturalwellness.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/go-natural-wellness.png",
  },
  {
    slug: "scan4connect",
    name: "Scan4Connect",
    website: "https://www.scan4connect.com/shop",
    approved: true,
    hidden: false,
  },
  {
    slug: "little-ninja-gym",
    name: "Little Ninja Gym",
    website: "https://littleninjagym.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/little-ninja-gym.png",
  },
  {
    slug: "barefruit",
    name: "Barefruit",
    website: "https://barefruit.in/",
    approved: true,
    hidden: false,
  },
  {
    slug: "alsamin-tours-and-travels",
    name: "Alsamin Tours and Travels",
    website: "https://www.alsamintoursandtravels.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/alsamin-tours-and-travels.avif",
  },
  {
    slug: "eva2z",
    name: "EVA2Z",
    website: "https://www.eva2z.com/landing/#top",
    approved: true,
    hidden: false,
    logoPath: "/clients/eva2z.png",
  },
  {
    slug: "femenya",
    name: "Femenya",
    website: "https://femenya.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/femenya.webp",
  },
  {
    slug: "hadscraft-tech",
    name: "Hadscraft Tech",
    website: "https://hadscrafttech.com/",
    approved: true,
    hidden: false,
    note: "Text badge active; low-res original kept in assets-source",
  },
  {
    slug: "gofix-appliances",
    name: "GoFix Appliances",
    website: "https://gofixappliances.com/",
    approved: true,
    hidden: false,
    logoPath: "/clients/gofix-appliances.webp",
  },
  {
    slug: "powermax-fitness",
    name: "Powermax Fitness",
    website: "https://www.powermaxfitness.net/home.html",
    approved: true,
    hidden: false,
  },
  {
    slug: "rks-tint-and-tire",
    name: "RK’s Tint & Tire",
    website: "https://www.rktintandtire.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "gurez",
    name: "Gurez",
    website: "https://gurez.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "the-little-trunk",
    name: "The Little Trunk",
    website: "https://thelittletrunk.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "dr-venture",
    name: "Dr. Venture",
    website: "https://drventure.in/",
    approved: true,
    hidden: false,
  },
  {
    slug: "eldearly",
    name: "Eldearly",
    website: "https://giving.classy.org/campaign/605198/donate",
    approved: true,
    hidden: false,
  },
  {
    slug: "vital-hope-foundation",
    name: "Vital Hope Foundation",
    website: "https://vitalhopefoundation.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "calyx-skin-lab",
    name: "Calyx Skin Lab",
    website: "https://www.calyxskinlab.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "damac",
    name: "DAMAC",
    website: "https://promotions.damacproperties.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "sheows",
    name: "SHEOWS",
    website: "https://sheows.org/",
    approved: true,
    hidden: false,
  },
  {
    slug: "popup-kids",
    name: "Popup Kids",
    website: "https://popupkids.in/",
    approved: true,
    hidden: false,
  },
  {
    slug: "creative-packers",
    name: "Creative Packers",
    website: "https://creativepackers.shop/",
    approved: true,
    hidden: false,
  },
  {
    slug: "vastu-by-anchal",
    name: "Vastu by Anchal",
    website: "https://vastubyanchal.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "anantsri-infra",
    name: "Anantsri Infra",
    internalHref: "/case-studies/anantsri-infra",
    approved: true,
    hidden: false,
  },
  {
    slug: "gangasagar-tourism",
    name: "Gangasagar Tourism",
    website: "https://www.gangasagar.in/",
    approved: true,
    hidden: false,
  },
  {
    slug: "sukham-hospital",
    name: "Sukham Hospital",
    website:
      "https://www.uttarakhandayurved.co.in/serviceprivate/sukham-hospital%3A-cancer-%26-surgical-centre",
    approved: true,
    hidden: false,
  },
  {
    slug: "terratip",
    name: "Terratip",
    website: "https://www.terratip.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "the-first-planet",
    name: "The First Planet",
    website: "https://www.thefirstplanet.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "fragranzia",
    name: "Fragranzia",
    website: "https://fragranzia.in/",
    approved: true,
    hidden: false,
  },
  {
    slug: "fincrest-india",
    name: "Fincrest India",
    website: "https://fincrestindia.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "jivdani-hospital",
    name: "Jivdani Hospital",
    website: "https://jivdanihospital.com/",
    approved: true,
    hidden: false,
  },
  {
    slug: "liba-online",
    name: "LIBA Online",
    website: "https://libaonline.com/",
    approved: true,
    hidden: false,
  },
];

export const publicClients = clientBrands.filter((c) => !c.hidden);

export const clientsContent: ClientsContent = {
  title: "Trusted by growing brands",
  clients: clientBrands,
};
