// lib/dumpsterServicesData.js
// Data source for the dumpster pages served by
// app/dumpster-rental/[slug]/page.js. Two kinds of entry:
//   kind: 'use'   a project or waste type (roofing, concrete, cleanout, etc.)
// We rent one size, a 16 ft dump trailer, so every page is project-based.
// Each entry is genuinely distinct so no two pages read as duplicates.
// Add a page by adding an object here; the route and sitemap pick it up.

export const dumpsterServices = {
  // ------------------------------------------------------------- use cases
  'roofing-dumpster': {
    slug: 'roofing-dumpster', kind: 'use', name: 'Roofing Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Dumpster Rental For Roofing.',
    metaTitle: 'Roofing Dumpster Rental in North Atlanta, GA',
    metaDescription: 'Roll-off dumpster for roof tear-offs across north Atlanta. Sized for shingle weight with tonnage set up front, so a re-roof stays on budget. Flat rate.',
    lede: 'A roof tear-off drops a heavy, fast-growing pile of shingles. The right dumpster, sized for weight, keeps the job clean and the budget intact.',
    intro: 'Roofing debris is deceptively heavy. Asphalt shingles add up in tonnage long before they fill a big box, so sizing a roofing dumpster is as much about weight as volume. We match the box to your roof and set your tonnage allowance and any per-ton overage up front, so a re-roof does not turn into a surprise bill.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Asphalt shingle tear-offs', note: 'Single and multi-layer roofs.' },
      { name: 'Re-roof debris', note: 'Old shingles, felt, and flashing.' },
      { name: 'Residential roofs', note: 'Our 16 ft trailer suits most homes.' },
      { name: 'Weight-set pricing', note: 'Tonnage confirmed before you book.' },
    ],
    how: [
      { n: '1', title: 'Tell us the roof', body: 'Square footage and layers help us size it and set tonnage.' },
      { n: '2', title: 'We drop it', body: 'Positioned for easy loading, with a text on the way.' },
      { n: '3', title: 'We haul it', body: 'Picked up when the tear-off is done.' },
    ],
    faqs: [
      { q: 'What size dumpster do I need for a roof?', a: 'Our 16 ft dump trailer handles most residential roof tear-offs. Because shingles are heavy, the real driver is weight, so tell us the square footage and layers and we confirm the fit and set your tonnage allowance up front. Bigger roofs may need a second load, and we will tell you before you book.' },
      { q: 'How is roofing debris priced?', a: 'By weight as well as size, since shingles are dense. You get a flat rate with a tonnage allowance included, and any per-ton overage is stated before you book, no surprises after pickup.' },
      { q: 'Can the dumpster sit near the house for loading?', a: 'Yes. We place it where it is easiest to load from the roofline while protecting your driveway, so tossing debris straight in is quick and clean.' },
    ],
    related: [
      { href: '/dumpster-rental', label: 'Our 16 ft dumpster' },
      { href: '/junk-removal/construction-debris-removal', label: 'Construction debris' },
      { href: '/what-size-dumpster', label: 'Will it fit my project?' },
    ],
  },

  'renovation-dumpster': {
    slug: 'renovation-dumpster', kind: 'use', name: 'Renovation Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Dumpster Rental For Renovations.',
    metaTitle: 'Renovation Dumpster Rental in North Atlanta',
    metaDescription: 'Roll-off dumpster for renovations and remodels across north Atlanta. Room for drywall, flooring, cabinets, and demo debris. Flat rate, load on your time.',
    lede: 'A remodel makes debris in waves, demo day, then flooring, then the old cabinets. A dumpster in the driveway catches it all on your schedule.',
    intro: 'Renovations generate debris over days or weeks, which is exactly when a roll-off beats calling for a haul each time. Keep it on-site through the project and load drywall, flooring, cabinets, trim, and demo debris as you go. Our 16 ft trailer covers most single-room and mid-size remodels, and for a whole-home gut we empty it and bring it back when it fills.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Kitchen & bath remodels', note: 'Cabinets, tile, fixtures, and drywall.' },
      { name: 'Whole-home renovations', note: 'Multi-room debris over time.' },
      { name: 'Flooring projects', note: 'Old carpet, hardwood, and tile.' },
      { name: 'DIY remodels', note: 'Load at your own pace, no rush.' },
    ],
    how: [
      { n: '1', title: 'Tell us the scope', body: 'One room or the whole house, we size it right.' },
      { n: '2', title: 'We drop it', body: 'On-site for the project, with a text on the way.' },
      { n: '3', title: 'We haul it', body: 'Swap it or pull it when the dust settles.' },
    ],
    faqs: [
      { q: 'Will one dumpster cover my renovation?', a: 'For a kitchen, bath, or single-room remodel, our 16 ft trailer usually holds it all. For a whole-home gut, plan on us emptying it and bringing it back when it fills, and we schedule that so the project keeps moving. Tell us the scope and we will tell you straight.' },
      { q: 'How long can I keep it?', a: 'Your flat rate includes a rental window that fits the project. Renovations run long, so if you need more time we can extend it or empty it and bring it back, and we tell you those terms up front.' },
      { q: 'Can I put drywall and flooring in it?', a: 'Yes. Drywall, flooring, cabinets, trim, and general demo debris all go in. Just keep hazardous materials like wet paint and solvents out, and ask us if you are unsure about a material.' },
    ],
    related: [
      { href: '/demolition', label: 'Demolition' },
      { href: '/junk-removal/construction-debris-removal', label: 'Construction debris' },
      { href: '/what-size-dumpster', label: 'Will it fit my project?' },
    ],
  },

  'concrete-dumpster': {
    slug: 'concrete-dumpster', kind: 'use', name: 'Concrete & Heavy Debris Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Dumpster For Concrete & Heavy Debris.',
    metaTitle: 'Concrete Dumpster Rental in North Atlanta',
    metaDescription: 'Roll-off dumpster for concrete, dirt, brick, and heavy debris across north Atlanta. Sized for weight with tonnage up front. Flat rate, no surprise overage.',
    lede: 'Concrete, dirt, and brick are heavy in a way that catches people off guard. The trick is a smaller box and honest tonnage numbers up front.',
    intro: 'Heavy debris is all about weight, not volume. A driveway slab or a patio tear-out can hit a dumpster\u2019s weight limit while the box still looks half empty, which is why we only part-fill the trailer with concrete, dirt, brick, and block and set your tonnage allowance and per-ton overage before you book. No mystery charges after the haul.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Concrete & slab removal', note: 'Driveways, patios, and walkways.' },
      { name: 'Dirt & soil', note: 'Excavation and grading spoil.' },
      { name: 'Brick & block', note: 'Masonry tear-outs.' },
      { name: 'Asphalt & stone', note: 'Dense material handled right.' },
    ],
    how: [
      { n: '1', title: 'Tell us the material', body: 'Concrete, dirt, or brick, and roughly how much.' },
      { n: '2', title: 'We size it right', body: 'A smaller box, with tonnage and overage set up front.' },
      { n: '3', title: 'We haul it', body: 'Picked up and disposed of properly.' },
    ],
    faqs: [
      { q: 'How much concrete can go in the dumpster?', a: 'Less than you would think by looking at it. Concrete is so heavy that the trailer hits its weight limit long before it looks full, so we tell you how much it can safely take and set the tonnage allowance up front. Bigger slabs may take more than one load.' },
      { q: 'How is heavy debris priced?', a: 'By weight. You get a flat rate with a tonnage allowance included, and any overage is billed per ton at a number we give you before you book. That is the honest way to price dense material.' },
      { q: 'Can I mix concrete with other junk?', a: 'Usually not. Clean concrete and dirt are often recycled separately, so mixing them with general trash can add cost. Keep heavy debris in its own box, and we will tell you how to sort it.' },
    ],
    related: [
      { href: '/dumpster-weight-limits', label: 'Dumpster weight limits' },
      { href: '/what-size-dumpster', label: 'Will it fit my project?' },
      { href: '/dumpster-rental', label: 'All dumpster rentals' },
    ],
  },

  'cleanout-dumpster': {
    slug: 'cleanout-dumpster', kind: 'use', name: 'Cleanout Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Dumpster Rental For Cleanouts.',
    metaTitle: 'Cleanout Dumpster Rental in North Atlanta, GA',
    metaDescription: 'Roll-off dumpster for garage, basement, and whole-home cleanouts across north Atlanta. Load it on your own time. Flat rate, tonnage included.',
    lede: 'Some cleanouts are a weekend, not an afternoon. A dumpster in the driveway lets you work through the garage or basement at your own pace.',
    intro: 'When you would rather clear a space yourself over a few days than have a crew do it in one visit, a cleanout dumpster is the move. Fill it as you sort through the garage, basement, attic, or the whole house, and we haul it when you are done. Our 16 ft trailer covers most home cleanouts.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Garage cleanouts', note: 'Years of accumulated clutter.' },
      { name: 'Basement & attic', note: 'Stored junk and old furniture.' },
      { name: 'Whole-home purges', note: 'Downsizing or a big declutter.' },
      { name: 'Move-outs', note: 'Everything left behind, cleared.' },
    ],
    how: [
      { n: '1', title: 'Tell us the space', body: 'Garage, basement, or whole house. We confirm the 16 ft trailer fits.' },
      { n: '2', title: 'We drop it', body: 'In the driveway, with a text when it is on the way.' },
      { n: '3', title: 'We haul it', body: 'Fill it on your schedule, and we pick it up.' },
    ],
    faqs: [
      { q: 'Is one dumpster enough for a garage cleanout?', a: 'For most garage and basement cleanouts, yes, our 16 ft trailer holds it. If you are clearing a whole house, we can empty it and bring it back when it fills. Tell us the space and we will tell you straight.' },
      { q: 'Should I rent a dumpster or book a junk removal crew?', a: 'If you want to sort and load at your own pace over a few days, a dumpster is usually cheaper. If you want it gone today with no lifting, a junk removal crew wins. We do both, so we will point you to the better deal.' },
      { q: 'How long do I get to keep it?', a: 'Your flat rate includes a rental window built for a cleanout, so you have time to work through the space. If you need longer, we can extend, and you hear those terms up front.' },
    ],
    related: [
      { href: '/junk-removal/garage-cleanout', label: 'Garage cleanout service' },
      { href: '/junk-removal-vs-dumpster-rental', label: 'Dumpster or junk removal?' },
      { href: '/what-size-dumpster', label: 'Will it fit my project?' },
    ],
  },

  'moving-dumpster': {
    slug: 'moving-dumpster', kind: 'use', name: 'Moving Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Dumpster Rental For Moving.',
    metaTitle: 'Moving Dumpster Rental in North Atlanta, GA',
    metaDescription: 'Roll-off dumpster for moves and downsizing across north Atlanta. Clear what is not coming with you before the movers arrive. Flat rate, load on your time.',
    lede: 'Every move uncovers a pile of stuff that is not making the trip. A dumpster on-site lets you purge as you pack, so you only move what you actually want.',
    intro: 'Moving is the best time to lighten the load, and a dumpster makes it easy. Whether you are downsizing, clearing a home before a sale, or just tired of hauling the same junk to a new place, keep a roll-off in the driveway and toss what is not coming with you as you pack. Our 16 ft trailer suits most moves.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Pre-move purges', note: 'Toss it before you pack it.' },
      { name: 'Downsizing', note: 'Clearing out for a smaller home.' },
      { name: 'Pre-sale cleanouts', note: 'Empty the house before listing.' },
      { name: 'Post-move leftovers', note: 'Boxes and junk from the old place.' },
    ],
    how: [
      { n: '1', title: 'Pick your dates', body: 'Tell us your move date and we plan the drop around it.' },
      { n: '2', title: 'We drop it', body: 'On your drive before packing starts, with a text on the way.' },
      { n: '3', title: 'We haul it', body: 'Load as you sort, and we pick it up when you are set.' },
    ],
    faqs: [
      { q: 'Is one dumpster enough for a move?', a: 'For most household moves and pre-move purges, our 16 ft trailer is plenty. If you are clearing a whole house before a sale, we can empty it and bring it back when it fills. Tell us the home size and we will tell you straight.' },
      { q: 'When should I have it dropped?', a: 'A few days before you start packing works best, so you can purge as you go. We coordinate the drop and pickup around your moving dates.' },
      { q: 'Can I use it for donations too?', a: 'Keep usable items separate for donation, and use the dumpster for what is truly done. If you have a lot of good items, our junk removal crew can haul and donate them instead.' },
    ],
    related: [
      { href: '/dumpster-rental/cleanout-dumpster', label: 'Cleanout dumpster' },
      { href: '/junk-removal/furniture-removal', label: 'Furniture removal' },
      { href: '/what-size-dumpster', label: 'Will it fit my project?' },
    ],
  },

  'yard-waste-dumpster': {
    slug: 'yard-waste-dumpster', kind: 'use', name: 'Yard Waste Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Dumpster Rental For Yard Waste.',
    metaTitle: 'Yard Waste Dumpster Rental in North Atlanta, GA',
    metaDescription: 'Roll-off dumpster for yard waste and landscaping across north Atlanta. Branches, brush, sod, and green debris. Flat rate, load on your own schedule.',
    lede: 'A big landscaping project or a heavy prune generates more green waste than the curb can take. A dumpster gives you somewhere to put all of it.',
    intro: 'Major yard work, clearing overgrowth, redoing landscaping, taking down hedges, produces a mountain of brush, branches, and green debris. A roll-off lets you pile it in as you work instead of bagging it or making dump runs. We can size it to the project, and keep in mind that soil and stone are heavy enough to need their own load.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Landscaping projects', note: 'Brush, branches, and green waste.' },
      { name: 'Overgrowth clearing', note: 'Hedges, shrubs, and vines.' },
      { name: 'Sod & plant removal', note: 'Old lawns and beds pulled up.' },
      { name: 'Seasonal cleanups', note: 'Big spring and fall yard work.' },
    ],
    how: [
      { n: '1', title: 'Tell us the project', body: 'Green waste, or mixed with soil? We size it right.' },
      { n: '2', title: 'We drop it', body: 'Placed near the work, with a text on the way.' },
      { n: '3', title: 'We haul it', body: 'Fill it as you clear, and we pick it up.' },
    ],
    faqs: [
      { q: 'Can I put branches and brush in a dumpster?', a: 'Yes. Branches, brush, leaves, and green waste all go in, and a roll-off beats bagging it or making repeated dump runs for a big project.' },
      { q: 'What about dirt and sod?', a: 'Soil, sod, and stone are heavy, so if your project mixes green waste with a lot of dirt, we may recommend a separate load for the heavy material. We will sort that out when you book.' },
      { q: 'Is one dumpster enough for yard work?', a: 'For most pruning and clearing projects, yes. A full landscape overhaul may need a second load. Tell us the scope and we will tell you straight before you book.' },
    ],
    related: [
      { href: '/junk-removal/yard-debris-removal', label: 'Yard debris removal' },
      { href: '/dumpster-rental/concrete-dumpster', label: 'Heavy debris dumpster' },
      { href: '/what-size-dumpster', label: 'Will it fit my project?' },
    ],
  },

  'contractor-dumpster': {
    slug: 'contractor-dumpster', kind: 'use', name: 'Contractor Dumpster',
    eyebrow: 'Dumpster rental for your project',
    h1: 'Contractor Dumpster Rentals.',
    metaTitle: 'Contractor Dumpster Rental in North Atlanta, GA',
    metaDescription: 'Dependable 16 ft dumpster rentals for contractors across north Atlanta. On-time drops, quick dump-and-return turnarounds, and flat pricing you can bid against.',
    lede: 'A contractor lives and dies by the schedule. When the dumpster shows up on time and gets emptied when you call, the whole job stays on track.',
    intro: 'For remodelers, roofers, and trades, a dumpster is only as good as the company behind it. We drop our 16 ft trailer on your timeline, and when it fills we haul it, dump it, and bring it back so the site keeps moving. Flat pricing with the tonnage allowance stated up front means you can fold a dependable number into your bid, and text alerts keep you posted on every drop and pickup.',
    goodForTitle: 'Built For',
    goodFor: [
      { name: 'Remodelers', note: 'Kitchen, bath, and room debris on schedule.' },
      { name: 'Roofers', note: 'Weight-checked loads for tear-offs.' },
      { name: 'Repeat customers', note: 'Book us job after job.' },
      { name: 'Quick turnarounds', note: 'Full trailer dumped and back on site.' },
    ],
    how: [
      { n: '1', title: 'Book it', body: 'Tell us the job, the material, and your dates.' },
      { n: '2', title: 'We drop it', body: 'On time, with a text when we are on the way.' },
      { n: '3', title: 'We empty it', body: 'Call when it is full and we dump it and bring it back.' },
    ],
    faqs: [
      { q: 'Do you work with contractors on repeat jobs?', a: 'Yes. Plenty of our rentals are for remodelers and roofers who book us job after job. You get the same flat pricing and the same on-time drops every time.' },
      { q: 'What happens when the dumpster fills mid-job?', a: 'Call or text us. We haul the full trailer, dump it, and bring it back to your site, usually the same day, so the crew is not standing around.' },
      { q: 'Is pricing predictable for bids?', a: 'That is the point. You get a flat rate with a tonnage allowance included and any per-ton overage stated up front, so you can fold a dependable number into your estimate.' },
    ],
    related: [
      { href: '/dumpster-rental', label: 'Our 16 ft dumpster' },
      { href: '/junk-removal/construction-debris-removal', label: 'Construction debris' },
      { href: '/demolition', label: 'Demolition' },
    ],
  },

}

export const dumpsterServiceSlugs = Object.keys(dumpsterServices)
export const getDumpsterService = (slug) => dumpsterServices[slug] || null
