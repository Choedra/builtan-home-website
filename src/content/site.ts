// Everything Cheling still needs to confirm lives here, so it can be filled in one place.
// Leave a value as null to hide it on the site (the matching link or row is not shown).

export const business = {
  name: "Builtan Home",
  legalName: "Builtan Home Construction and Maintenance",
  tagline: "Your one stop home solution.",
  url: "https://builtan.com.au",
  location: "Perth, Western Australia",
  phone: null as string | null, // e.g. "0400 000 000"
  email: null as string | null, // e.g. "hello@builtan.com.au"
  abn: null as string | null,
  licence: null as string | null,
  areas: null as string | null, // e.g. "Perth metro, from Joondalup to Mandurah"
};

export const telHref = business.phone ? `tel:${business.phone.replace(/\s+/g, "")}` : null;

export type Service = {
  id: string;
  name: string;
  short: string;
  includes: string;
  description: string;
  photo?: string; // path under /public, e.g. "/photos/carpentry.jpg"
};

export const services: Service[] = [
  {
    id: "carpentry",
    name: "Carpentry and repairs",
    short: "carpentry",
    includes: "Doors, trims, cabinetry",
    description:
      "General carpentry, doors, trims, cabinetry and the repairs that keep a home working the way it should.",
  },
  {
    id: "roofing",
    name: "Roofing and gutters",
    short: "roofing",
    includes: "Repairs, ridge repointing, gutters",
    description:
      "Roof repairs, ridge repointing, and gutter cleaning or replacement, done safely and checked properly.",
  },
  {
    id: "painting",
    name: "Painting",
    short: "painting",
    includes: "Inside, outside, eaves, alfresco",
    description:
      "Interior and exterior painting, ceilings, eaves and alfresco areas, with the patching and prep done first.",
  },
  {
    id: "bathrooms",
    name: "Bathrooms and tiling",
    short: "bathroom work",
    includes: "Regrouting, sealing, repairs",
    description:
      "Regrouting, resealing and targeted bathroom repairs that stop small leaks turning into big ones.",
  },
  {
    id: "paving",
    name: "Paving and fencing",
    short: "paving or fencing",
    includes: "Repairs, repaving, retaining walls",
    description: "Paving repairs and repaving, fencing and retaining walls, built level and solid.",
  },
  {
    id: "maintenance",
    name: "General maintenance",
    short: "maintenance",
    includes: "Plasterboard, brickwork, odd jobs",
    description:
      "Ceiling and plasterboard patching, hinges, brick repointing, lawn mowing and the small jobs on your list.",
  },
];

export const steps = [
  { title: "Enquiry", text: "Send photos, rough measurements and what you have in mind." },
  {
    title: "Inspection",
    // Confirm with Cheling before launch that the fee can be shown publicly.
    text: "We visit, measure, and check access and conditions. The inspection costs $80.",
  },
  { title: "Quote", text: "An itemised quote, usually within seven business days." },
  { title: "Build", text: "Scheduled work with the right crew, tools and materials." },
  { title: "Handover", text: "We walk through the finished job with you. It isn’t signed off until it’s right." },
];

// Real before/after jobs only. Leave the photos empty until Cheling sends them.
export const featuredProject = {
  name: null as string | null,
  suburb: null as string | null,
  summary: null as string | null,
  before: undefined as string | undefined,
  after: undefined as string | undefined,
};

// Real customer reviews only. An empty list hides the section.
export const reviews: { quote: string; name: string; suburb: string }[] = [];

export const heroPhoto: string | undefined = undefined;

// While developing, empty sections show labelled placeholders. In the live build
// they stay hidden until real content is added above.
export const showPlaceholders = process.env.NODE_ENV !== "production";
export const hasProject = Boolean(featuredProject.before && featuredProject.after) || showPlaceholders;
