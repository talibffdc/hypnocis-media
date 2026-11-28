export interface ClientBrand {
  slug: string;
  name: string;
  website: string;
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
];

export const publicClients = clientBrands.filter((c) => !c.hidden);

export const clientsContent: ClientsContent = {
  title: "Trusted by growing brands",
  clients: clientBrands,
};
