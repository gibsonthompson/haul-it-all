// Shared public business identity and navigation.

export const site = {
  name: "Haul It All",
  // Full name as listed on Google Business Profile and Yelp. Used as the schema
  // name so Google and AI answer engines match the site to those listings.
  // The short name stays in page titles (and the quote API org lookup).
  listingName: "Haul It All Junk Removal and Dumpster Rental",
  // Haul It All is operated by this company. Shown on /about, in the footer,
  // and as legalName in the LocalBusiness schema.
  legalName: "ALJ Management LLC",
  tagline: "Gone for good.",
  phone: "(678) 994-2331",
  phoneHref: "tel:+16789942331",
  url: "https://choosehaulitall.com",
  regionLabel: "Lawrenceville & Metro Atlanta",
  // Add the Google Business Profile, Facebook, Nextdoor, Yelp URLs here as they
  // go live. They feed sameAs in the schema, which ties the brand together for
  // Google and AI answer engines.
  sameAs: [],
  // Confirmed by Gibson, December 2026.
  hours: { label: "Open 7 Days, 8 AM to 8 PM", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
  licensedInsured: true,
  familyOwned: true,
  // Matches the Google Business Profile and Yelp listing location (no street shown).
  address: { locality: "Lawrenceville", region: "GA", postalCode: "30043", country: "US" },
  payments: ["Cash", "Credit Card", "Zelle", "Venmo"],
};

// Big Tex 14TD dump trailer, 16-foot bed with 4-foot sides (manufacturer specs).
// Weight per load is confirmed at booking because the tow vehicle, not the
// trailer rating, sets the practical limit.
export const trailer = {
  model: "Big Tex 14TD",
  length: "16 ft",
  width: "6 ft 11 in (83 in)",
  sides: "4 ft",
  volume: "About 16 cubic yards",
  specs: [
    ["Bed Length", "16 ft"],
    ["Bed Width", "6 ft 11 in"],
    ["Side Height", "4 ft"],
    ["Volume", "16 Cu Yd"],
  ],
  features: ["Rear barn doors with spreader gate", "Hydraulic dump bed", "Steel floor and walls", "Tarp for the ride to disposal"],
};

export function canonicalUrl(path) {
  return new URL(path, site.url).href;
}

export const nav = [
  { label: "Junk Removal", href: "/junk-removal" },
  { label: "Dumpster Rental", href: "/dumpster-rental" },
  { label: "Demolition", href: "/demolition" },
  { label: "How It Works", href: "/#how" },
  { label: "Service Areas", href: "/#areas" },
  { label: "FAQ", href: "/#faq" },
];

// The service hubs have an on-page form with the service already selected.
export function quoteHref(pathname) {
  return ["/", "/junk-removal", "/dumpster-rental", "/demolition"].includes(pathname) ? "#quote" : "/#quote";
}

// Metro Atlanta forward, with all of the original North Georgia towns kept.
export const areas = [
  "Lawrenceville", "Duluth", "Suwanee", "Norcross", "Buford",
  "Alpharetta", "Roswell", "Johns Creek", "Sandy Springs", "Dunwoody",
  "Marietta", "Woodstock", "Cumming", "Sugar Hill", "Braselton",
  "Hoschton", "Jefferson", "Flowery Branch", "Oakwood", "Gainesville",
  "Dawsonville", "Dahlonega", "Clermont", "Lula", "Murrayville",
];

export const demolitionServices = [
  { name: "Shed Removal", blurb: "Show the base, door access and any wiring. Note nearby fences or structures that limit the working area." },
  { name: "Deck Removal", blurb: "Show where the deck connects to the building, how high it sits and whether stairs or railings are part of the request." },
  { name: "Fence Removal", blurb: "Share the length, material and type of posts. Identify the gates and fence sections that should stay." },
];

export const steps = [
  { title: "Show Us What Goes", body: "Send an item list or photos with your city or ZIP code. Mention stairs, a tight doorway or a long walk to the truck." },
  { title: "Agree On Scope And Timing", body: "Confirm which items will be taken, where the crew can park and when pickup is available." },
  { title: "Point Out What Stays", body: "On pickup day, show the crew the items to remove. They carry out, load and haul the items you agreed on." },
];

export const faqs = [
  { q: "Should I book junk removal or rent a dumpster?", a: "Book junk removal if you want a crew to carry and load the items. Rent a dumpster trailer if you want to load it yourself as the project progresses." },
  { q: "What should I send to get a quote?", a: "Send your city or ZIP code, preferred dates and a description of the job. Photos of the items, structure or trailer placement area help us review the scope." },
  { q: "What size dumpster does Haul It All rent?", a: "Haul It All rents one 16-foot Big Tex dump trailer with 4-foot steel sides. The bed is about 6 feet 11 inches wide and holds roughly 16 cubic yards. Ask about fit using your planned materials, estimated amount and placement area." },
  { q: "How soon can I schedule a pickup?", a: "We work 7 days a week, 8 AM to 8 PM. Availability depends on the address, scope and requested dates, so tell us your deadline when you ask for a quote." },
  { q: "How can I pay?", a: "We take cash, credit cards, Zelle and Venmo." },
  { q: "What areas does Haul It All serve?", a: "We focus on Lawrenceville, Gwinnett County and nearby metro Atlanta communities. We also list other North Georgia areas. Share your ZIP code so we can confirm availability for your address." },
];

export const junkFaqs = [
  { q: "Can you carry a couch out of an upstairs room?", a: "Tell us about the stairs, turns and narrow doorways before pickup. Include photos of the couch and the route out so we can confirm whether the crew can remove it." },
  { q: "Can I request pickup for just one item?", a: "Yes. Describe the item, the floor it is on and where the crew can park. If anything needs to be disconnected or taken apart, include that in the request." },
  { q: "How can I get a quote for an estate or whole-home cleanout?", a: "List the rooms to be cleared and send overview photos of each one. Identify what stays and flag heavy items or limited access." },
  { q: "What should I keep out of the pickup?", a: "Keep hazardous materials such as chemicals, solvents and wet paint out of the pickup. If you are unsure about an item, describe it when you request a quote." },
];

export const dumpsterFaqs = [
  { q: "Is 16 feet enough space for my project?", a: "The bed is 16 feet long, about 6 feet 11 inches wide with 4-foot sides, which works out to roughly 16 cubic yards. Heavy debris can hit the weight limit before the trailer looks full, so share the debris type and amount and we will check volume, weight and placement before you book." },
  { q: "How long can I keep the trailer?", a: "Confirm the rental window when you get your quote. Share your start and pickup dates and discuss what happens if your schedule changes." },
  { q: "Can I put concrete or shingles in the trailer?", a: "Ask before loading dense materials such as concrete or shingles. The safe load depends on the material and its weight as well as the space it takes up." },
  { q: "What should I do if I run out of space?", a: "Stop loading and contact us about pickup. For a job likely to exceed one trailer load, tell us before booking so you can plan around that limit." },
];
