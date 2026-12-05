import type { LandingImageId } from "../../landingImages";
import { countyHubInfo, cityToCounty, GEO } from "../_shared";
import type { LocationData } from "../types";

function baseCity(slug: string, display: string): Pick<LocationData, "slug" | "kind" | "url" | "city" | "county" | "countySlug" | "state" | "phone" | "nearestHub" | "geo"> {
  const cs = cityToCounty[slug]!;
  const info = countyHubInfo[cs];
  return {
    slug,
    kind: "city",
    url: `/towing-${slug}`,
    city: display,
    county: info.city,
    countySlug: cs,
    state: "CA",
    phone: info.phone,
    nearestHub: info.hub,
    geo: GEO[slug]!,
  };
}

const img = (id: LandingImageId) => id;

export const contraCostaCityLocations: LocationData[] = [
  {
    ...baseCity("concord", "Concord"),
    heroKicker: "Todos Santos, Sunvalley & I-680 / CA-4 mesh",
    metaTitle: "Concord Towing | 680, CA-4 & Willow Pass Fleet",
    metaDescription:
      "Concord tow trucks for I-680, CA-4, and Sunvalley Mall. Live dispatch, flatbed EV moves, and medium-duty for industrial corridors toward Pittsburg.",
    h1: "Concord Towing Along I-680, CA-4 & the Sunvalley Retail Belt",
    heroSubhead: "From Willow Pass industrial yards to Todos Santos dining rows, dispatch routes Contra Costa crews who understand 680 commuter surge.",
    neighborhoodIntro:
      "Concord is a 680 spine city with CA-4 freight pressure and dense retail. We plan for Sunvalley weekend traffic, industrial aprons near the refinery row approaches, and BART-adjacent pickups.",
    localIntro:
      "A seized caliper on 680 near Willow Pass or a fleet van at a logistics gate needs GVWR honesty before we roll. Heavy Haulers pairs Contra Costa dispatch with flatbed-first defaults for EV-heavy daily drivers and medium-duty depth for work trucks heading toward Antioch on CA-4.",
    primaryKeyword: "concord towing",
    secondaryKeywords: ["tow truck concord ca", "i-680 concord towing", "ca-4 tow concord", "flatbed concord"],
    longTailKeywords: ["sunvalley mall tow truck", "willow pass towing", "ev towing concord", "todos santos tow"],
    lsiTerms: ["680", "ca-4", "sunvalley", "flatbed", "fleet", "dispatch"],
    neighborhoodsServed: ["Todos Santos", "Clayton Valley", "North Concord", "Sunvalley", "Holbrook", "Cowell", "Canterbury Village", "Todos Santos Plaza", "Concord Blvd corridor", "Willow Pass area"],
    freeways: ["I-680", "CA-4", "CA-242"],
    landmarks: ["Sunvalley Shopping Center", "Todos Santos Plaza", "Concord Pavilion", "Willow Pass Industrial", "Concord BART", "Mt. Diablo approaches"],
    confidencePoints: [
      { title: "680 commuter surge honesty", body: "We reset ETAs when Pleasant Hill / Walnut Creek stacks ripple north." },
      { title: "CA-4 freight awareness", body: "Truck-heavy lanes need patient staging and cone discipline." },
      { title: "Industrial GVWR depth", body: "Medium-duty for loaded vans and small box trucks." },
      { title: "Flatbed-first for EV & AWD", body: "Protective loading for commuter crossovers." },
      { title: "Live dispatcher continuity", body: "One owner for your call." },
    ],
    commonScenarios: [
      "680 shoulder stalls near Willow Pass",
      "CA-4 overheating toward Pittsburg",
      "Sunvalley lot jump-starts",
      "Todos Santos curb breakdowns",
      "BART-adjacent pickups",
    ],
    faqs: [
      { q: "How fast on I-680 in Concord?", a: "Live ETA based on Pleasant Hill stack and active units." },
      { q: "Do you tow on CA-4?", a: "Yes — mile marker and direction help CHP coordination." },
      { q: "EV towing?", a: "Flatbed-first standard." },
      { q: "Work trucks?", a: "GVWR first." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "Sunvalley busy day?", a: "We add staging time — honest windows." },
    ],
    images: { hero: img("heavy_semi_box_trailer"), services: [img("light_suv_highway"), img("light_rivian_ev"), img("medium_commercial_truck_recovery")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "walnut-creek", anchorBlurb: "Walnut Creek hub & BART" },
      { slug: "antioch", anchorBlurb: "CA-4 east corridor" },
      { slug: "richmond", anchorBlurb: "I-80 toward bridges" },
      { slug: "pleasanton", anchorBlurb: "680 south Tri-Valley" },
      { slug: "oakland", anchorBlurb: "880 toward the Bay" },
      { slug: "san-francisco", anchorBlurb: "Peninsula & Bay Bridge" },
    ],
    relatedGuides: [
      { slug: "delivery-van-towing-concord-ca", title: "Delivery van towing Concord" },
      { slug: "i-680-breakdown-walnut-creek-checklist", title: "I-680 breakdown checklist" },
    ],
    serviceHighlights: [
      { title: "680 / CA-4 corridor rescue", body: "Commuter and freight lanes with CHP-aware staging.", imageId: "light_suv_highway", featured: true },
      { title: "Sunvalley retail flatbed", body: "EV shoppers and family SUVs with lot patience.", imageId: "light_rivian_ev" },
      { title: "Industrial fleet assist", body: "Willow Pass yards and medium-duty depth.", imageId: "medium_commercial_truck_recovery" },
    ],
    localKnowledge: [
      { icon: "Route", title: "680 ripple", body: "Walnut Creek incidents move ETAs in Concord — we monitor live." },
      { icon: "Truck", title: "GVWR", body: "We avoid underrated wreckers on loaded trucks." },
      { icon: "Car", title: "EV mix", body: "Flatbed default unless cleared." },
      { icon: "ShieldCheck", title: "Trust", body: "DOT-compliant securement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "680/4", label: "Corridor fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Fleet", label: "Medium-duty ready" },
    ],
    testimonials: [
      { name: "Carlos M.", neighborhood: "Sunvalley", vehicle: "Toyota Highlander", quote: "Mall traffic was wild — they still threaded the flatbed in safely." },
      { name: "Janet P.", neighborhood: "North Concord", vehicle: "Tesla Model Y", quote: "680 shoulder at dusk — dispatcher stayed on the line until I saw brake lights." },
      { name: "Rick D.", neighborhood: "Willow Pass area", vehicle: "Freightliner M2", quote: "Right wrecker for our box truck. No drama." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("walnut-creek", "Walnut Creek"),
    heroKicker: "680 / 24 split, Broadway Plaza & BART hub",
    metaTitle: "Walnut Creek Towing | 680, BART & Broadway Plaza",
    metaDescription:
      "Walnut Creek tow trucks for I-680, CA-24, and Broadway Plaza. Live dispatch, flatbed EV moves, and gateway routing toward Mt. Diablo recreation.",
    h1: "Walnut Creek Towing at the 680 / 24 Gateway & Broadway Plaza",
    heroSubhead: "From downtown BART to Orinda-bound 24 merges, dispatch routes crews who understand Caldecott backup ripple and Broadway weekend crowds.",
    neighborhoodIntro:
      "Walnut Creek is a Contra Costa dispatch anchor — 680 / 24 pressure, upscale retail, and Diablo-bound recreation traffic. We plan for Broadway Plaza congestion and Ygnacio Valley arterials.",
    localIntro:
      "A flat tire at Broadway Plaza or a bricked 12V near BART needs operators who respect Walnut Creek’s pedestrian-first downtown. Heavy Haulers sets ETAs with Caldecott tunnel ripple in mind and keeps flatbed-first discipline for EV-heavy Lamorinda commuters passing through.",
    primaryKeyword: "walnut creek towing",
    secondaryKeywords: ["tow truck walnut creek", "i-680 walnut creek", "broadway plaza tow", "flatbed walnut creek"],
    longTailKeywords: ["walnut creek bart tow truck", "ygnacio valley towing", "ev towing walnut creek", "680 walnut creek tow"],
    lsiTerms: ["680", "24", "broadway", "bart", "flatbed", "dispatch"],
    neighborhoodsServed: ["Downtown Walnut Creek", "Northgate", "Saranap", "Lakewood", "Rossmoor", "Ygnacio Valley", "Castle Hill", "Buena Vista", "Heather Farm", "Treat Blvd corridor"],
    freeways: ["I-680", "CA-24", "CA-4"],
    landmarks: ["Broadway Plaza", "Walnut Creek BART", "Lesher Center", "Heather Farm Park", "Ygnacio Plaza", "Mt. Diablo Blvd gateway"],
    confidencePoints: [
      { title: "Caldecott ripple awareness", body: "When 24 backs up, 680 changes — we update ETAs with reasons." },
      { title: "Broadway Plaza patience", body: "Weekend retail traffic gets cone discipline and calm radios." },
      { title: "Flatbed-first for EV & luxury", body: "Lamorinda commuter mix expects careful loading." },
      { title: "BART-adjacent staging", body: "We pick legal pockets and avoid blocking bus islands." },
      { title: "Transparent scope", body: "Plan confirmed before hookup." },
    ],
    commonScenarios: [
      "680 incidents near Ygnacio Valley Rd",
      "CA-24 merge overheating",
      "Broadway Plaza lot EV flatbeds",
      "BART kiss-and-ride pickups",
      "Ygnacio Valley arterial breakdowns",
    ],
    faqs: [
      { q: "Do you pick up at Walnut Creek BART?", a: "Yes — share which lot and whether you are on Ygnacio or California side." },
      { q: "EV towing?", a: "Flatbed-first standard." },
      { q: "Broadway Plaza on weekends?", a: "We add staging time — honest ETAs." },
      { q: "24 toward Orinda?", a: "Yes — tunnel backups may adjust ETA — we communicate." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "Commercial vans?", a: "GVWR first." },
    ],
    images: { hero: img("light_suv_tree_lined"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "concord", anchorBlurb: "680 north & CA-4" },
      { slug: "pleasanton", anchorBlurb: "680 south Tri-Valley" },
      { slug: "richmond", anchorBlurb: "I-80 west" },
      { slug: "oakland", anchorBlurb: "24/13 toward the Bay" },
      { slug: "antioch", anchorBlurb: "CA-4 east" },
      { slug: "san-francisco", anchorBlurb: "Bay Bridge & Peninsula" },
    ],
    relatedGuides: [
      { slug: "i-680-breakdown-walnut-creek-checklist", title: "I-680 breakdown checklist" },
      { slug: "delivery-van-towing-concord-ca", title: "Delivery van towing Concord" },
    ],
    serviceHighlights: [
      { title: "680 / 24 gateway rescue", body: "Caldecott-aware ETAs and merge staging.", imageId: "light_suv_highway", featured: true },
      { title: "Broadway Plaza flatbed", body: "Luxury and EV shoppers with pedestrian-first discipline.", imageId: "light_luxury_flatbed" },
      { title: "BART-adjacent pickup", body: "Tight lot and island awareness.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Route", title: "Tunnel ripple", body: "Orinda backups change 680 — we watch live maps." },
      { icon: "MapPin", title: "Downtown staging", body: "We avoid blocking Iron Horse Trail crossings." },
      { icon: "Car", title: "EV mix", body: "Flatbed default unless cleared." },
      { icon: "ShieldCheck", title: "Trust", body: "Soft straps and photo-ready securement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "24/680", label: "Gateway fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Flatbed", label: "EV standard" },
    ],
    testimonials: [
      { name: "Heather N.", neighborhood: "Northgate", vehicle: "BMW X5", quote: "Broadway Saturday — they were patient with pedestrians and still fast." },
      { name: "Miguel A.", neighborhood: "Ygnacio Valley", vehicle: "Tesla Model 3", quote: "680 shoulder — dispatcher tracked CHP clearance with me." },
      { name: "Susan K.", neighborhood: "Rossmoor", vehicle: "Lexus RX", quote: "Calm, professional, exactly what you want when you are shaken up." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("richmond", "Richmond"),
    heroKicker: "I-80, Richmond Parkway & refinery row approaches",
    metaTitle: "Richmond Towing | 80, San Rafael Bridge & Industrial",
    metaDescription:
      "Richmond tow trucks for I-80, I-580, and Richmond Parkway. Live dispatch, flatbed EV moves, and industrial routing near the port and refinery row.",
    h1: "Richmond Towing for I-80, the Parkway & Refinery-Row Industry",
    heroSubhead: "From Point San Pablo to Cutting Blvd, dispatch routes crews who understand 80 truck surge and industrial gate protocols.",
    neighborhoodIntro:
      "Richmond bridges heavy freight, bridge approaches, and dense neighborhoods. We plan for 80 shoulder heat, San Rafael Bridge detours, and industrial aprons along the refinery corridor.",
    localIntro:
      "A blown tire on 80 near Carlson or a fleet van at a Richmond Parkway yard needs operators who respect PPE rules and high-wind bridge approaches. Heavy Haulers triages with GVWR, hazmat awareness questions when relevant, and flatbed-first defaults for commuter EVs heading to Marin.",
    primaryKeyword: "richmond towing",
    secondaryKeywords: ["tow truck richmond ca", "i-80 richmond towing", "richmond parkway tow", "flatbed richmond"],
    longTailKeywords: ["san rafael bridge tow truck", "point richmond towing", "industrial richmond tow", "ev towing richmond"],
    lsiTerms: ["i-80", "parkway", "port", "flatbed", "industrial", "dispatch"],
    neighborhoodsServed: ["Point Richmond", "Iron Triangle", "Hilltop", "Belding Woods", "Panhandle Annex", "Santa Fe", "North & East", "Marina Bay", "Richmond Annex", "Cutting Blvd corridor"],
    freeways: ["I-80", "I-580", "CA-123"],
    landmarks: ["Richmond-San Rafael Bridge approaches", "Richmond Parkway", "Point San Pablo Harbor", "Rosie the Riveter WWII Home Front", "Hilltop Mall area", "Chevron / refinery row approaches"],
    confidencePoints: [
      { title: "80 truck-lane fluency", body: "We respect truck merge timing and stage with full reflective kit." },
      { title: "Bridge approach wind awareness", body: "High-profile loads get extra strap checks and slower speeds." },
      { title: "Industrial gate literacy", body: "PPE and escort questions when your site requires them." },
      { title: "Flatbed-first for commuters", body: "EV and AWD Marin commuters protected." },
      { title: "Honest ETAs", body: "Bridge incidents ripple fast — we communicate changes." },
    ],
    commonScenarios: [
      "I-80 shoulder stalls near Carlson Blvd",
      "Richmond Parkway industrial van tows",
      "Marina Bay retail lot assists",
      "Point Richmond narrow street winch-outs",
      "Bridge approach overheating",
    ],
    faqs: [
      { q: "Do you tow on I-80 in Richmond?", a: "Yes — mile marker and direction help CHP coordination." },
      { q: "San Rafael Bridge approaches?", a: "Yes — mention high-profile vehicle and wind conditions if relevant." },
      { q: "EV towing?", a: "Flatbed-first standard." },
      { q: "Industrial yards?", a: "Share gate and PPE rules when required." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "Hilltop area?", a: "Yes — retail lot congestion planned for." },
    ],
    images: { hero: img("light_suv_highway"), services: [img("medium_commercial_truck_recovery"), img("light_rivian_ev"), img("heavy_semi_box_trailer")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "berkeley", anchorBlurb: "I-80 toward campus" },
      { slug: "oakland", anchorBlurb: "MacArthur Maze & 880" },
      { slug: "concord", anchorBlurb: "680 toward Central CC" },
      { slug: "walnut-creek", anchorBlurb: "680 hub & 24" },
      { slug: "hayward", anchorBlurb: "880 south East Bay" },
      { slug: "san-francisco", anchorBlurb: "Bay Bridge routing" },
    ],
    serviceHighlights: [
      { title: "I-80 & bridge approach rescue", body: "Wind-aware staging and CHP coordination.", imageId: "light_suv_highway", featured: true },
      { title: "Industrial fleet assist", body: "Parkway yards and GVWR-matched wreckers.", imageId: "medium_commercial_truck_recovery" },
      { title: "EV commuter flatbed", body: "Marin-bound EVs protected.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Route", title: "80 vs 580", body: "We pick approach based on bridge incidents and live maps." },
      { icon: "Building2", title: "Refinery row", body: "Some gates require escort timing — we ask first." },
      { icon: "Car", title: "EV mix", body: "Flatbed default unless cleared." },
      { icon: "ShieldCheck", title: "Trust", body: "DOT-compliant operators." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "80", label: "Truck-lane fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Wind-smart", label: "Bridge aware" },
    ],
    testimonials: [
      { name: "DeShawn J.", neighborhood: "Iron Triangle", vehicle: "Chevy Silverado", quote: "Industrial gate paperwork — they handled it like pros." },
      { name: "Linda F.", neighborhood: "Marina Bay", vehicle: "Tesla Model 3", quote: "Windy bridge day — straps checked twice without me asking." },
      { name: "Paul R.", neighborhood: "Hilltop", vehicle: "Honda Pilot", quote: "Mall parking chaos — still fast, still calm." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("antioch", "Antioch"),
    heroKicker: "CA-4 delta commute, Somersville & Sand Creek",
    metaTitle: "Antioch Towing | CA-4, 160 & East County Fleet",
    metaDescription:
      "Antioch tow trucks for CA-4, CA-160, and Somersville Rd. Live dispatch, flatbed EV moves, and medium-duty for Sand Creek logistics.",
    h1: "Antioch Towing Along CA-4, the Delta Commute & Sand Creek Logistics",
    heroSubhead: "From Somersville retail to Highway 160 approaches, dispatch routes East County crews who understand delta wind and truck-heavy lanes.",
    neighborhoodIntro:
      "Antioch spans long arterials, newer master plans, and CA-4 freight pressure. We plan for Somersville congestion, BART-adjacent pickups, and Sand Creek logistics aprons.",
    localIntro:
      "A cooling system failure on CA-4 near Hillcrest or a fleet van at a Sand Creek loading zone needs GVWR honesty and wind awareness near open delta fetch. Heavy Haulers routes medium-duty when needed and keeps flatbed-first defaults for EV families commuting toward BART or 680.",
    primaryKeyword: "antioch towing",
    secondaryKeywords: ["tow truck antioch ca", "ca-4 antioch towing", "somersville tow", "flatbed antioch"],
    longTailKeywords: ["sand creek antioch towing", "bart antioch tow truck", "delta wind tow", "ev towing antioch"],
    lsiTerms: ["ca-4", "160", "sand creek", "flatbed", "fleet", "dispatch"],
    neighborhoodsServed: ["Downtown Rivertown", "Deer Valley", "Country Manor", "Black Diamond", "Prewett Ranch", "Hillcrest", "Sand Creek", "Contra Loma", "Mokelumne Shores", "Somersville corridor"],
    freeways: ["CA-4", "CA-160", "SR-4 BART / eBART corridor"],
    landmarks: ["Antioch BART", "Somersville Towne Center", "Contra Loma Regional Park", "San Joaquin River approaches", "Rivertown dining", "Sand Creek planning area"],
    confidencePoints: [
      { title: "CA-4 freight awareness", body: "Truck-heavy lanes need patient staging and cone discipline." },
      { title: "Delta wind discipline", body: "Open fetch areas get extra strap checks on flatbeds." },
      { title: "Sand Creek logistics fluency", body: "Dock numbers and GVWR questions up front." },
      { title: "Flatbed-first for commuters", body: "EV and AWD BART park-and-ride protection." },
      { title: "Honest ETAs", body: "Long arterials mean real distance math — no fantasy windows." },
    ],
    commonScenarios: [
      "CA-4 overheating near Hillcrest",
      "Somersville retail lot assists",
      "BART massive lot jump-starts",
      "Sand Creek industrial van tows",
      "160 bridge approach assists",
    ],
    faqs: [
      { q: "Do you tow on CA-4?", a: "Yes — mile marker and direction help CHP coordination." },
      { q: "BART lots?", a: "Yes — share row/section when possible." },
      { q: "EV towing?", a: "Flatbed-first standard." },
      { q: "Work trucks?", a: "GVWR first." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "Windy days?", a: "We adjust securement and speed — safety over rush." },
    ],
    images: { hero: img("heavy_oversize_sunset"), services: [img("light_suv_highway"), img("medium_commercial_truck_recovery"), img("light_rivian_ev")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "concord", anchorBlurb: "680 & Willow Pass" },
      { slug: "stockton", anchorBlurb: "CA-4 toward Central Valley" },
      { slug: "walnut-creek", anchorBlurb: "680 west toward BART hub" },
      { slug: "richmond", anchorBlurb: "I-80 toward bridges" },
      { slug: "oakland", anchorBlurb: "880 toward the Bay" },
      { slug: "livermore", anchorBlurb: "580 Altamont connector" },
    ],
    serviceHighlights: [
      { title: "CA-4 corridor rescue", body: "Freight-aware staging and commuter EV flatbeds.", imageId: "light_suv_highway", featured: true },
      { title: "Sand Creek logistics", body: "Medium-duty for fleet vans and equipment moves.", imageId: "medium_commercial_truck_recovery" },
      { title: "BART lot EV flatbed", body: "Protective loading for daily EV commuters.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Route", title: "4 vs 160", body: "We pick approach based on bridge wind and closures." },
      { icon: "MountainSnow", title: "Delta wind", body: "Open fetch — we double-check straps after the first mile." },
      { icon: "Truck", title: "GVWR", body: "Loaded trucks get the right wrecker class." },
      { icon: "ShieldCheck", title: "Trust", body: "DOT-compliant securement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "CA-4", label: "Freight-lane fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Wind-smart", label: "Delta aware" },
    ],
    testimonials: [
      { name: "Terrence B.", neighborhood: "Sand Creek", vehicle: "Isuzu NPR", quote: "Dock codes, PPE, GVWR — they asked the right questions before showing up." },
      { name: "Maria G.", neighborhood: "Deer Valley", vehicle: "Tesla Model Y", quote: "BART lot at night — I felt safe with their communication." },
      { name: "Steve W.", neighborhood: "Rivertown", vehicle: "Ford F-150", quote: "CA-4 shoulder in wind — crew was dialed in." },
    ],
    signatureColor: "orange",
  },
];
