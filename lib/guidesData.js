const junk = { name: "Junk Removal", path: "/junk-removal" };
const rental = { name: "Dumpster Rental", path: "/dumpster-rental" };

const links = {
  junk: { href: junk.path, label: "Explore Junk Removal" },
  rental: { href: rental.path, label: "Explore Dumpster Trailer Rental" },
  junkCost: { href: "/junk-removal-cost", label: "See What Affects Junk Removal Cost" },
  rentalCost: { href: "/dumpster-rental-cost", label: "See What A Rental Quote Should Cover" },
  compare: { href: "/junk-removal-vs-dumpster-rental", label: "Compare Pickup And Rental" },
  size: { href: "/what-size-dumpster", label: "Check Trailer Fit" },
  weight: { href: "/dumpster-weight-limits", label: "Understand Trailer Weight Limits" },
  materials: { href: "/what-can-go-in-a-dumpster", label: "Check Materials Before Loading" },
  prepare: { href: "/how-to-prepare", label: "Prepare For Pickup Or Delivery" },
  disposal: { href: "/where-does-junk-go", label: "Find Local Disposal Options" },
};

const sources = {
  hallLandfill: { href: "https://www.hallcounty.org/364/Solid-Waste-Collection-Landfill-Division", label: "Hall County Landfill Rules" },
  hallElectronics: { href: "https://www.hallcounty.org/1369/Electronics", label: "Hall County Electronics Drop-Off List" },
  roswell: { href: "https://www.roswellgov.com/government/departments-division/environmental-public-works/garbage-sanitation/roswell-transfer-station/", label: "Roswell Transfer Station Rules" },
  householdHazards: { href: "https://www.epa.gov/hw/household-hazardous-waste-hhw", label: "EPA Household Hazardous Waste Guidance" },
  batteries: { href: "https://www.epa.gov/recycle/used-lithium-ion-batteries", label: "EPA Lithium-Ion Battery Disposal Guidance" },
  refrigerators: { href: "https://www.epa.gov/section608/safe-disposal-procedures-household-appliances-use-refrigerants", label: "EPA Refrigerated Appliance Disposal Guidance" },
};

export const junkCostGuide = {
  path: links.junkCost.href,
  label: "Junk Removal Cost",
  parent: junk,
  title: "How Much Does Junk Removal Cost?",
  description: "See what affects a metro Atlanta junk removal quote, from item counts and stairs to dense debris, and what photos to send for a pickup.",
  intro: "A junk removal quote depends on what goes, how much there is and what it takes to carry it out. A curbside sofa and a sleeper sofa in an upstairs room are different jobs, even when they look about the same size in a photo.",
  takeaway: {
    title: "Describe The Pickup In One Message",
    text: "Include your city or ZIP code, item count, where everything sits and where the crew could park. Send one wide photo of the items and another of any tight stairs or doorway.",
  },
  section: {
    title: "What Can Change The Quote?",
    intro: "Give each hauler the same list, photos and access details. Ask what the quoted scope includes and when a change requires approval.",
    items: [
      { title: "Amount And Handling", text: "List each bulky item and give a rough count of bags or boxes. Call out dense debris and items such as safes, sleeper sofas or exercise machines that may need an assessment." },
      { title: "Carry Route And Parking", text: "A curbside pickup has a shorter carry than a back room reached through stairs or a narrow elevator. Mention gates, parking restrictions, elevator bookings and where the closest vehicle access is.", link: links.prepare },
      { title: "Work Outside The Item List", text: "Keep attached fixtures separate from loose junk on your list. Ask about disassembly, disconnects, special handling and what happens if you add items after approval." },
    ],
  },
  quote: { title: "Request A Junk Removal Quote", service: junk.name, text: "Share the pickup address or ZIP code, the items that are going and any stairs or long carries. Photos help us understand the amount and access." },
  faqTitle: "Questions About Junk Removal Pricing",
  faqs: [
    { q: "Can I Get A Quote For One Item?", a: "Yes. Name the item, where it sits and any stairs or narrow turns. Mention if it folds out, contains a motor or is attached to the building." },
    { q: "What If My Pickup List Changes?", a: "Send the revised list before pickup and ask for an updated scope and price. Extra items, heavier materials or different access can change the work." },
    { q: "Do Photos Give Me A Final Price?", a: "Photos help show the amount and the carry route. Ask when the quote is final and have the provider confirm any changes to the scope with you before work begins." },
  ],
  related: [links.junk, links.compare, links.disposal],
};

export const rentalCostGuide = {
  path: links.rentalCost.href,
  label: "Dumpster Rental Cost",
  parent: rental,
  title: "How Much Does Dumpster Rental Cost?",
  description: "See what to confirm in a quote for Haul It All’s 16-foot dump trailer, including dates, materials, weight and changes to pickup.",
  intro: "A dumpster trailer quote depends on the delivery address, rental dates, materials and expected weight. For Haul It All’s 16-foot dump trailer, check what the quoted amount covers from delivery through pickup.",
  takeaway: {
    title: "Compare The Same Rental Terms",
    text: "Check the allowed debris, pickup date, any included weight and what happens if you need extra time or your load changes. Use the same project details when comparing quotes.",
    link: links.weight,
  },
  section: {
    title: "What To Ask Before Booking",
    intro: "Start with the rental dates, your site and what you plan to load. A garage cleanout and a bathroom tear-out can need very different handling.",
    items: [
      { title: "Delivery, Pickup And Time", text: "Confirm the trailer placement, whether delivery and pickup are in the quote, and the dates it covers. If your finish date might move, ask about availability and the cost of changing pickup." },
      { title: "Materials And Weight Terms", text: "List materials separately, including tile, shingles, masonry and soil. Ask what can go together, what limit applies and whether excess weight or extra handling affects the price.", link: links.materials },
      { title: "Access And Approvals", text: "Send driveway and approach photos. Flag gates, tight turns or shared parking. If you need a street or shared space, confirm who can authorize the placement and whether you will need to pay for it." },
    ],
  },
  quote: { title: "Request A Dumpster Rental Quote", service: rental.name, text: "Include the delivery city or ZIP code, dates, materials and a photo of the proposed spot and its approach." },
  faqTitle: "Questions About Trailer Rental Pricing",
  faqs: [
    { q: "Is A Weight Allowance Included?", a: "Ask what the quote includes for your materials, whether weight affects the price and how the load will be checked. Confirm the safe loading limit separately." },
    { q: "Can I Keep The Trailer Longer?", a: "Contact us before the agreed pickup. Ask whether an extension is available and confirm any revised terms before changing your schedule." },
    { q: "What If My Project Makes More Debris Than I Expected?", a: "Pause before adding more material and contact us about the agreed pickup or a different disposal plan. If you can see the scope expanding before booking, ask about alternatives then." },
  ],
  related: [links.rental, links.size, links.compare],
};

export const comparisonGuide = {
  path: links.compare.href,
  label: "Junk Removal Vs. Dumpster Rental",
  title: "Junk Removal Vs. Dumpster Rental",
  description: "Decide between crew-loaded junk removal and a self-loaded 16-foot dump trailer by comparing labor, timing, placement and materials.",
  intro: "Choose junk removal when you need a crew to carry out agreed items. Consider a dumpster rental when debris will build up over several days and you have people to load it and an approved place for the trailer.",
  takeaway: {
    title: "Compare The Whole Job",
    text: "A rental quote covers a different scope from a crew pickup. Add any help you would hire for loading and check the rental dates, materials and weight before comparing totals.",
  },
  section: {
    title: "Which Option Fits Your Project?",
    intro: "Start with who will do the lifting, then check when the debris will be ready and where it can wait.",
    items: [
      { title: "Furniture And Appliances In Place", text: "Ask about junk removal when a few bulky pieces are indoors or difficult to move. Share the number of items, stairs and any disconnects so the crew can assess the carry-out.", link: links.junkCost },
      { title: "Renovation Debris Produced In Stages", text: "Consider a trailer if your team can load as it works and the materials, projected weight and dates can be agreed before delivery. Review the placement before counting on that option.", link: links.rentalCost },
      { title: "Mixed Cleanout With Specialty Items", text: "List the general debris and specialty items separately. Compare a crew pickup for the full list with a trailer for approved material plus a separate plan for anything that needs special handling.", link: links.materials },
    ],
  },
  quote: { title: "Get A Quote For Your Project", service: junk.name, text: "Choose the service you are leaning toward. If you are deciding between them, describe when the debris will be ready, who can load it and where a trailer could go." },
  faqTitle: "Questions To Ask When Comparing",
  faqs: [
    { q: "Is A Dumpster Cheaper Than Junk Removal?", a: "Compare quotes for the same items and address. Consider what labor is included, how long you need the trailer, and any weight, handling or placement terms." },
    { q: "Which Option Works Without Room For A Trailer?", a: "Ask about a crew pickup if you lack an approved place to leave a trailer. Share where the truck could stop and any restrictions on loading or building access." },
    { q: "Can I Ask About Both Options?", a: "Yes. Tell us the item list, project dates, who can load and where a trailer could go. Include any heavy or restricted items so both options can be assessed against the same scope." },
  ],
  related: [links.junk, links.rental, links.prepare],
};

export const weightGuide = {
  path: links.weight.href,
  label: "Dumpster Weight Limits",
  parent: rental,
  title: "How Dumpster Weight Limits Work",
  description: "Learn the difference between trailer volume, safe payload and a quoted weight allowance before loading shingles, masonry or other dense debris.",
  intro: "A trailer can reach its safe weight limit while it still has room inside. Before loading, confirm what materials are accepted, how much weight can be carried and how weight affects your quote.",
  takeaway: {
    title: "Send The Material And Quantity",
    text: "Identify heavy materials separately. For example, give a roof’s approximate area and layer count, or the area and thickness of tile or concrete. Photos supplement those details.",
    link: links.materials,
  },
  section: {
    title: "Three Limits To Keep Separate",
    intro: "Haul It All uses one 16-foot dump trailer. Its length alone cannot tell you how much debris fits or how much it can safely carry.",
    items: [
      { title: "Space In The Trailer", text: "Usable space depends on the interior dimensions and loading rules. Bulky furniture can take up much of the space even when the load is relatively light.", link: links.size },
      { title: "Safe Payload", text: "Payload is the weight of material the trailer can safely carry under the agreed conditions. Masonry, soil, tile and shingles can use up that capacity before the trailer looks full. Get material-specific approval before loading." },
      { title: "Weight In The Quote", text: "A quoted weight allowance, if one applies, is a pricing term. Ask how weight is measured, what the quote includes and what happens if the material or quantity changes.", link: links.rentalCost },
    ],
  },
  quote: { title: "Ask About Your Load", service: rental.name, text: "Tell us the material, approximate quantity and whether it is mixed or wet. Leave dense debris out until you have confirmed acceptance and a loading limit." },
  faqTitle: "Questions About Heavy Debris",
  faqs: [
    { q: "Can I Use The Fill Line To Judge Weight?", a: "No. A fill line indicates how high material may sit. Dense material can reach the safe weight limit below that line. Confirm the limit for the exact material before loading." },
    { q: "Can I Load Concrete Or Soil?", a: "Ask first. Describe the material, approximate amount and any mixed debris. Acceptance and safe loading limits must be confirmed for the job." },
    { q: "What If The Load Changes After Delivery?", a: "Pause loading and contact us before adding heavier or different material. Confirm what can be carried and whether pickup or the scope needs to change." },
  ],
  related: [links.rental, links.rentalCost, links.prepare],
};

export const materialsGuide = {
  path: links.materials.href,
  label: "Dumpster Materials",
  parent: rental,
  title: "What Can Go In A Dumpster?",
  description: "Check what to disclose before loading a dumpster trailer, including household clutter, renovation debris, dense loads and special-handling items.",
  intro: "Load only the materials confirmed for your rental. List household junk, renovation debris and heavy material separately. Set aside batteries, liquids, pressurized cylinders and refrigerant appliances until you have a separate disposal plan.",
  takeaway: {
    title: "Check The Full Load Before Delivery",
    text: "List everything you expect to load, including what is in bags or boxes. If you discover a new material during the job, pause and check whether it can go in with the approved load.",
    link: links.weight,
  },
  section: {
    title: "Sort Your List Before You Load",
    intro: "Material rules depend on the load and where it can be accepted. A public facility’s list applies to that facility. Confirm Haul It All’s terms for your specific rental.",
    items: [
      { title: "Household Items And Loose Remodel Debris", text: "Disclose furniture, boxes, cabinets, drywall and similar items. List any mattresses, tires, electronics, yard debris and appliances by type so their handling can be confirmed separately." },
      { title: "Dense Materials", text: "Flag shingles, tile, concrete, brick and soil before booking. Share separate quantities and wait for confirmation on acceptance, mixing and safe loading limits.", link: links.weight },
      { title: "Paint, Fuel And Other Household Hazards", text: "Keep liquid paint, solvents, fuel, pesticides and propane cylinders out of a general load. Ask the local waste agency about collection for the material you have.", link: sources.householdHazards },
      { title: "Batteries And Refrigerant Appliances", text: "Use separate collection for lithium-ion batteries and devices that contain them. If you have a refrigerator, freezer or air conditioner, identify it by type and ask about a separate route for refrigerant appliances.", link: sources.batteries },
    ],
  },
  quote: { title: "Confirm What Your Rental Can Take", service: rental.name, text: "Send a material list, rough quantities and the job location. Call out dense, mixed or unusual items in the details field." },
  faqTitle: "Questions About Specific Materials",
  faqs: [
    { q: "Can A Mattress Go In The Trailer?", a: "Ask before loading. Give the count and whether box springs are included so mattress handling can be confirmed for that load." },
    { q: "Can I Put Paint In The Dumpster?", a: "Keep liquid paint out. Check your local collection program for the paint type, container and condition, including any rules for dried paint." },
    { q: "What If I Find An Item That Wasn’t Approved?", a: "Leave it out of the load and contact us with a description. Check local collection options if it needs separate handling." },
  ],
  related: [links.rental, links.disposal, links.rentalCost],
};

export const preparationGuide = {
  path: links.prepare.href,
  label: "Pickup And Delivery Preparation",
  title: "How To Prepare For Junk Removal Or Dumpster Delivery",
  description: "Prepare for a crew pickup or trailer delivery with separate checklists for items, carry routes, photos, placement and access.",
  intro: "For junk removal, mark what goes and check the path to the pickup vehicle. For dumpster delivery, photograph the approved spot and the route the tow vehicle would take to reach it.",
  takeaway: {
    title: "Take Two Kinds Of Photos",
    text: "Show the items or debris, then show the route. For a pickup that means stairs, corners and doors. For a trailer that means the entrance, surface and any gates or overhead obstacles.",
  },
  section: {
    title: "Get The Site Ready",
    intro: "A few clear photos and practical notes help identify access problems before a pickup or delivery is scheduled.",
    items: [
      { title: "Before A Junk Pickup", text: "Separate items you are keeping, gather loose items where practical and mark anything going. Clear small obstacles from the carry route. Flag pieces that are attached, connected to utilities or too awkward to move without assessment.", link: links.junk },
      { title: "Before A Trailer Drop-Off", text: "Photograph the driveway from the street and the proposed spot from both directions. Share the narrowest opening, slopes, surface concerns and anything overhead. Ask how much room is needed to approach, place and collect the trailer.", link: links.size },
      { title: "Access On The Day", text: "Confirm parking, gate or elevator access, building hours and who can approve the work or placement. If you need to use shared parking or public space, check with the property manager or local authority first." },
    ],
  },
  quote: { title: "Share Your Site Details", service: junk.name, text: "Choose pickup or rental and include your city or ZIP code, project dates and anything that could restrict access." },
  faqTitle: "Questions Before Pickup Or Delivery",
  faqs: [
    { q: "Do I Need To Move Bulky Items Outside?", a: "Tell us where the items are and how to reach them. Confirm the carry-out in your quote. Leave heavy items in place while you confirm the plan." },
    { q: "Can I Leave Instructions If I Won’t Be There?", a: "Confirm in advance who can authorize the work or placement and how the crew will get access. Include an on-site contact if your building requires one." },
    { q: "How Do I Know The Trailer Can Go On My Driveway?", a: "Share photos, approximate dimensions, slope and surface details before booking. Confirm how the truck and trailer will get in and out, and ask about placement and surface protection for your site." },
  ],
  related: [links.compare, links.junkCost, links.materials],
};

export const disposalGuide = {
  path: links.disposal.href,
  label: "Disposal And Donation Options",
  parent: junk,
  title: "Where Can Your Junk Go?",
  description: "Find North Georgia options for donating usable items, recycling electronics and checking eligibility for public disposal in Hall County and Roswell.",
  intro: "Usable items may go to a donation center, eligible electronics can go to a recycling program, and other debris may need a permitted facility. Start with the item and where it came from, then check which public option accepts it.",
  takeaway: {
    title: "Ask Before A Pickup If The Destination Matters",
    text: "Separate the items you want donated or recycled and bring up any documentation you need before booking. The public programs listed here are options to check for your own drop-off.",
  },
  section: {
    title: "Find A Route For Each Item",
    intro: "Check condition, eligibility, fees and hours before driving. Keep items that need special handling separate from a general load.",
    items: [
      {
        title: "Clean, Usable Household Goods",
        text: "Check a donation center’s item and condition rules. Goodwill of North Georgia lists furniture and other household goods it can take under its guidelines. Ask the receiving organization directly if you need a receipt.",
        link: { href: "https://goodwillng.org/ways-to-support/donate-goods/items-we-do-and-dont-accept/", label: "Goodwill Of North Georgia Donation Guidelines" },
      },
      { title: "Electronics", text: "Hall County’s Recycling Center lists flat-screen TVs and computers. Check the county’s list for exceptions such as tube TVs.", link: sources.hallElectronics },
      { title: "Refrigerators, Freezers And Air Conditioners", text: "Use a collection or drop-off option that accepts equipment with refrigerant. Check what the program requires before moving the appliance.", link: sources.refrigerators },
      { title: "Debris Generated In Hall County", text: "Hall County’s landfill accepts eligible waste generated in the county. Check its separate rules for roofing shingles, mattresses, yard debris and large concrete or asphalt before you load for a trip.", link: sources.hallLandfill },
      { title: "Renovation Debris Near Roswell", text: "The Roswell Transfer Station accepts eligible construction and demolition material from Roswell residents only. Its rules for other eligible items allow nonresidents. Check the item list and whether proof of residency is needed.", link: sources.roswell },
      { title: "Paint, Chemicals And Batteries", text: "Check for a local household hazardous waste program for liquids and chemicals. Take lithium-ion batteries to a separate collection point. Confirm each item before a drop-off.", link: sources.householdHazards },
    ],
  },
  quote: { title: "Request Help With A Pickup", service: junk.name, text: "Share the item list and pickup location. Flag any items you want handled separately or any documentation you need before agreeing on the scope." },
  faqTitle: "Questions About Donation And Disposal",
  faqs: [
    { q: "Can I Request A Donation Receipt?", a: "If a receipt matters, arrange it with the organization receiving the donation. Discuss that requirement before booking a haul-away." },
    { q: "What Should I Do With A Refrigerator?", a: "Choose a drop-off or collection program that accepts appliances with refrigerant. If you live in the City of Gainesville, check the city’s special pickup arrangements before setting the appliance out." },
    { q: "Can I Use Any Public Drop-Off Site?", a: "Check the facility’s eligibility and accepted-material rules. Hall County checks where landfill waste was generated, and Roswell restricts construction debris at its transfer station to city residents." },
  ],
  related: [
    links.junk,
    { href: "/service-areas/gainesville", label: "Check Gainesville Special Pickup Options" },
    links.materials,
  ],
};

export const sizeGuide = {
  path: links.size.href,
  label: "Dumpster Trailer Fit",
  parent: rental,
  title: "What Size Dumpster Do I Need?",
  description: "Check whether one 16-foot Haul It All dump trailer can work for your project by reviewing placement, item sizes, materials and weight.",
  intro: "Haul It All rents one 16-foot Big Tex dump trailer with 4-foot steel sides, which holds about 16 cubic yards. That's plenty for most garage cleanouts, moves and room remodels. To see if it suits your project, check that the site has room for delivery and pickup and that your material fits within the approved space and weight limits.",
  specs: true,
  takeaway: {
    title: "Check Placement As Well As Capacity",
    text: "The trailer length alone gives neither its usable interior volume nor the space needed to maneuver. Send photos and measurements of the approach, narrowest opening and proposed placement.",
    link: links.prepare,
  },
  section: {
    title: "Check Fit For Your Project",
    intro: "Measure the site and the biggest objects. Describe dense materials separately so you can check what the trailer can safely carry before booking.",
    items: [
      { title: "Garage Cleanout Or Move", text: "Count boxes and bags, and measure bulky pieces. Tell us which items you can get to the trailer yourself and what might need a crew pickup.", link: links.compare },
      { title: "Remodel, Roofing Or Yard Work", text: "Separate cabinets and wood from tile, shingles, soil or masonry on your list. Provide approximate quantities and disclose mixed material. The load may reach its weight limit with space to spare.", link: links.weight },
      { title: "Delivery And Pickup Space", text: "Show the street approach, turns, gates, slope and anything overhead. Keep the agreed space and approach accessible for both delivery and pickup." },
    ],
  },
  quote: { title: "Check Whether The Trailer Fits", service: rental.name, text: "Send the project address or ZIP code, material list, approximate quantities and placement photos. If the project may exceed one load, say so before booking." },
  faqTitle: "Questions About Trailer Fit",
  faqs: [
    { q: "How Many Cubic Yards Is A 16-Foot Trailer?", a: "Our 16-foot Big Tex trailer has a bed about 6 feet 11 inches wide with 4-foot sides, so it holds roughly 16 cubic yards when loaded level with the top. Heavy materials can reach the weight limit before that, so describe your load and we will confirm fit for your project." },
    { q: "Will One Trailer Work For My Roof Tear-Off?", a: "Share the approximate roof area, number of layers and whether the load includes decking. Confirm acceptance and weight limits before deciding whether the trailer suits the job." },
    { q: "What If The Project Exceeds One Load?", a: "Discuss the full amount and materials before booking so you can plan another way to handle excess debris if needed. If the trailer is already at its agreed limit, stop loading and contact us about pickup." },
  ],
  related: [links.rental, links.materials, links.rentalCost],
};

export const customerGuides = [
  junkCostGuide,
  rentalCostGuide,
  sizeGuide,
  weightGuide,
  materialsGuide,
  comparisonGuide,
  disposalGuide,
  preparationGuide,
];
