// Central source of truth. Swap placeholder phone/url here.

export const site = {
  name: "Haul It All",
  // Haul It All is operated by this company. Shown on /about, in the footer,
  // and as legalName in the LocalBusiness schema.
  legalName: "ALJ Management LLC",
  tagline: "Gone for good.",
  phone: "(678) 994-2331",
  phoneHref: "tel:+16789942331",
  url: "https://choosehaulitall.com",
  regionLabel: "North Atlanta & North Georgia",
  // Service-area center (north metro Atlanta) for LocalBusiness GeoCircle schema.
  // Radius covers the metro plus up through Gainesville / Hall County.
  geo: { lat: 33.95, lng: -84.30, radiusMeters: 70000 },
  hours: "Mo-Sa 07:00-19:00",
  // Add the Google Business Profile, Facebook, Nextdoor, Yelp URLs here as they
  // go live. They feed sameAs in the schema, which ties the brand together for
  // Google and AI answer engines.
  sameAs: [],
};

export const nav = [
  { label: "Junk Removal", href: "/junk-removal" },
  { label: "Dumpster Rental", href: "/dumpster-rental" },
  { label: "Demolition", href: "/demolition" },
  { label: "How It Works", href: "/#how" },
  { label: "Service Areas", href: "/#areas" },
  { label: "FAQ", href: "/#faq" },
];

// Honest, verifiable trust points. No fabricated counts or ratings.
export const trustPoints = [
  { icon: "shield", label: "Licensed & insured" },
  { icon: "clock", label: "Same-day & next-day" },
  { icon: "tag", label: "Upfront flat pricing" },
  { icon: "leaf", label: "Donation-first disposal" },
];

// Metro Atlanta forward, with all of the original North Georgia towns kept.
export const areas = [
  "Alpharetta", "Roswell", "Johns Creek", "Sandy Springs", "Dunwoody",
  "Marietta", "Duluth", "Norcross", "Lawrenceville", "Woodstock",
  "Cumming", "Suwanee", "Buford", "Sugar Hill", "Braselton",
  "Hoschton", "Jefferson", "Flowery Branch", "Oakwood", "Gainesville",
  "Dawsonville", "Dahlonega", "Clermont", "Lula", "Murrayville",
];

export const junkServices = [
  { icon: "sofa", name: "Furniture removal", href: "/junk-removal/furniture-removal", blurb: "Couches, mattresses, dressers, the whole set, carried out without a scratch on your walls or a strain on your back." },
  { icon: "fridge", name: "Appliance removal", href: "/junk-removal/appliance-removal", blurb: "Fridges, washers, dryers, and water heaters, disconnected, hauled off, and sent to a recycler." },
  { icon: "garage", name: "Garage & basement cleanouts", href: "/junk-removal/garage-cleanout", blurb: "Reclaim the space you have been squeezing the car past for years, in an afternoon." },
  { icon: "house", name: "Estate cleanouts", href: "/junk-removal/estate-cleanout", blurb: "A whole home cleared with patience, care, and discretion, so you can focus on everything else." },
  { icon: "hottub", name: "Hot tub removal", href: "/junk-removal/hot-tub-removal", blurb: "We break it down and haul it out. You do not lift a bolt or touch a wrench." },
  { icon: "wrench", name: "Construction debris", href: "/junk-removal/construction-debris-removal", blurb: "Post-reno rubble cleared so the finished space is the only thing left to see." },
  { icon: "shed", name: "Shed & deck removal", href: "/junk-removal/shed-demolition", blurb: "Light demolition plus haul-away, that eyesore in the yard gone in one visit." },
  { icon: "box", name: "Hoarding cleanouts", href: "/junk-removal/hoarding-cleanout", blurb: "Judgment-free, discreet, and handled at your pace, one room at a time." },
  { icon: "leaf", name: "Yard waste", href: "/junk-removal/yard-debris-removal", blurb: "Brush, limbs, and storm debris cleared out fast, so the yard is yours again." },
  { icon: "truck", name: "Trash & clutter removal", href: "/junk-removal/trash-removal", blurb: "Bags, boxes, and the pile of odds and ends that never made it to the curb, gone in one trip." },
];

// One workhorse size: a 16 ft dump trailer that fits the vast majority of home
// projects. Priced flat with a tonnage allowance included.
export const dumpsterSizes = [
  { label: "16 ft", best: "Cleanouts, renovations, roofing tear-offs, yard projects, and small jobsite debris", dims: "16 ft dump trailer, tonnage included" },
];

export const dumpsterUses = [
  { icon: "house", name: "Residential cleanout", blurb: "Driveway-friendly, dropped on boards so your concrete stays clean." },
  { icon: "wrench", name: "Roofing", blurb: "Sized for shingles and sheathing, tonnage included." },
  { icon: "box", name: "Concrete & dirt", blurb: "Heavy clean loads, priced fairly by the ton." },
  { icon: "truck", name: "Construction & jobsite", blurb: "On-time delivery and pickup so the crew keeps moving." },
  { icon: "recycle", name: "Quick turnarounds", blurb: "Full trailer hauled, dumped, and back on your site, same day when you need it." },
];

export const demolitionServices = [
  { icon: "wrench", name: "Interior demolition", blurb: "Kitchen and bath gut-outs, walls, flooring, and built-ins removed and hauled in one visit." },
  { icon: "shed", name: "Shed & outbuilding teardown", blurb: "Old sheds and outbuildings taken down to the slab and carried off." },
  { icon: "house", name: "Deck & porch removal", blurb: "Rotten decks, porches, and railings dismantled and cleared to grade." },
  { icon: "box", name: "Fence removal", blurb: "Wood, chain-link, and posts pulled, concrete footings and all." },
  { icon: "truck", name: "Concrete & slab removal", blurb: "Patios, walkways, and small slabs broken out and loaded." },
  { icon: "hottub", name: "Hot tub & pool removal", blurb: "Hot tubs and above-ground pools broken down and hauled away." },
  { icon: "garage", name: "Garage & carport teardown", blurb: "Detached garages and carports demolished and the site cleared." },
  { icon: "leaf", name: "Debris haul-away included", blurb: "Every demo ends with a clean, swept site. No pile left behind." },
];

export const steps = [
  { n: "1", title: "Tell Us What's Got To Go", body: "Call, text, or send a few photos. We give you a real, flat price up front, no walkthrough required and no runaround." },
  { n: "2", title: "We Show Up On Time", body: "Same-week, often same-day. You get a heads-up text when we're on the way, and a uniformed crew that does every bit of the lifting." },
  { n: "3", title: "You Get Your Space Back", body: "We load it, sweep up, and haul it off, donating and recycling what we can. You're left with a clear room and one less thing on your mind." },
];

// FAQ sets. Each answer opens with a direct, one-sentence answer (what AI
// answer engines and featured snippets quote), then adds detail. Every page
// gets its own set so no two pages publish the same FAQPage schema.
export const faqs = [
  {
    q: "How much does junk removal cost near Atlanta?",
    a: "Junk removal is priced by how much space your items take up in the truck, so a single couch costs far less than a full garage. We give you a flat, upfront price before we start, and it does not change once we are loading. Send a photo or two through the quote form and we can usually price it on the spot.",
  },
  {
    q: "Do you offer same-day junk removal?",
    a: "Yes, same-day junk removal is often available if you call early in the day, and next-day is almost always open. We work Monday through Saturday across the north Atlanta suburbs and North Georgia.",
  },
  {
    q: "What items do you not take?",
    a: "We do not take hazardous materials such as wet paint, chemicals, solvents, asbestos, and certain fluids. Almost everything else is fine: furniture, appliances, mattresses, electronics, construction debris, yard waste, and full cleanouts. If you are not sure about an item, ask and we will tell you.",
  },
  {
    q: "Is junk removal or a dumpster rental cheaper?",
    a: "Junk removal is usually cheaper for a few large items or when you want it gone today, and a dumpster rental is usually cheaper for multi-day projects you want to load yourself. With junk removal our crew does all the lifting in one visit. With a dumpster we drop a 16 ft trailer in your driveway and you fill it at your own pace. Tell us the job and we will point you to the cheaper option.",
  },
  {
    q: "What size dumpster do you rent?",
    a: "We rent one size, a 16 ft dump trailer, which handles most home projects in a single load. It fits in a normal driveway, sits on boards to protect the concrete, and comes with a flat rate that includes a tonnage allowance.",
  },
  {
    q: "Are there hidden fees?",
    a: "No, there are no hidden fees. Junk removal is a flat price quoted before we start. Dumpster rental is a flat rate that includes delivery, pickup, the rental window, and a tonnage allowance, and any per-ton overage is stated before you book.",
  },
  {
    q: "What happens to my junk after you haul it?",
    a: "We sort every load and take usable items to local donation centers, send metal and appliances to recyclers, and dispose of only what is left. Ask and we will get you a donation receipt for your taxes.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve the north Atlanta suburbs and North Georgia, including Alpharetta, Roswell, Johns Creek, Sandy Springs, Dunwoody, Marietta, Duluth, Norcross, Lawrenceville, Woodstock, Sugar Hill, Cumming, Suwanee, Buford, and up through Gainesville and the Lake Lanier area. If you are nearby and do not see your town, call us anyway.",
  },
];

export const junkFaqs = [
  {
    q: "How does junk removal work?",
    a: "You send a photo or call, we give you a flat price, and our crew shows up, carries everything out, loads the truck, and sweeps up. You do not lift anything, and it is all handled in one visit.",
  },
  {
    q: "How is junk removal priced?",
    a: "Junk removal is priced by volume, meaning how much of the truck your items fill. A single appliance or couch is a small fraction of a load, and a packed garage may be a full truck. The price is flat and set before we start loading.",
  },
  {
    q: "Do I need to be home for junk removal?",
    a: "Not always. If the items are outside or in an open garage, we can often handle it without you there. For anything inside the house, someone needs to let the crew in.",
  },
  {
    q: "Do you take furniture and appliances from inside the house?",
    a: "Yes, we take items from anywhere in the home, including upstairs bedrooms, basements, and attics. We protect doorways and floors and carry everything out by hand.",
  },
  {
    q: "Do you remove junk from businesses?",
    a: "Yes, we clear offices, retail spaces, warehouses, and rental units, and we can work before or after business hours. Property managers use us for tenant turnovers.",
  },
  {
    q: "What do you not take?",
    a: "We do not take hazardous materials like wet paint, chemicals, solvents, asbestos, or medical waste. Everything else in a normal home or business is fair game.",
  },
];

export const dumpsterFaqs = [
  {
    q: "What size dumpster do you rent?",
    a: "We rent a 16 ft dump trailer, which holds most home cleanouts, remodels, and roof tear-offs in one load. It fits in a standard driveway and is set on boards to protect the surface.",
  },
  {
    q: "How long can I keep the dumpster?",
    a: "Every rental includes a rental window built into the flat rate, and we can extend it if your project runs long. We tell you the window and any extension cost before you book.",
  },
  {
    q: "What can I put in the dumpster?",
    a: "Household junk, furniture, construction debris, flooring, drywall, roofing shingles, and yard waste can all go in. Hazardous materials like paint, chemicals, tires, and batteries cannot, and heavy material like concrete and dirt has weight limits.",
  },
  {
    q: "Do I need a permit for a dumpster?",
    a: "No permit is needed when the dumpster sits on your private driveway, which is where we place it. Putting a dumpster on a public street usually requires a right-of-way permit from your city, and some HOAs have their own rules.",
  },
  {
    q: "How does dumpster weight work?",
    a: "Your flat rate includes a tonnage allowance, and any weight over it is billed per ton at a rate we give you before you book. Concrete, dirt, and shingles are heavy, so we part-fill the trailer with those.",
  },
  {
    q: "What happens when the dumpster is full?",
    a: "Call or text us and we haul it, dump it, and bring it back, usually the same day, so your project keeps moving.",
  },
];
