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

export const peninsulaCityLocations: LocationData[] = [
  {
    ...baseCity("san-francisco", "San Francisco"),
    heroKicker: "Embarcadero to Twin Peaks — flatbed-first recovery",
    metaTitle: "San Francisco Tow Truck & Flatbed Recovery | 24/7 Live Dispatch",
    metaDescription:
      "SF towing for hills, tight garages, and busy corridors. Live dispatch, flatbed for EV/AWD, and heavy-capable routing. Call for immediate help.",
    h1: "San Francisco Towing Built for Hills, Garages & Busy Corridors",
    heroSubhead: "Live dispatch routes the right rig for steep grades, SOMA garages, and Bay Bridge corridor traffic — day or night.",
    neighborhoodIntro:
      "From the Financial District to the Sunset, we coordinate pickups where shoulder space is tight, garages are low-clearance, and traffic moves fast. Tell dispatch your cross streets and vehicle type — we stage the approach before we roll.",
    localIntro:
      "San Francisco is not a flat grid. Steep blocks, one-way pinch points, and underground garages mean the wrong truck shows up late — or not at all. Heavy Haulers dispatches with neighborhood context: we ask about clearance, angle, and drivetrain so your vehicle is moved once, safely, with flatbed-first thinking for AWD, EVs, and performance cars.",
    primaryKeyword: "san francisco towing",
    secondaryKeywords: ["tow truck san francisco", "flatbed towing sf", "24/7 towing san francisco", "garage towing san francisco"],
    longTailKeywords: ["ev towing san francisco", "underground garage tow sf", "us-101 tow truck san francisco", "accident recovery financial district"],
    lsiTerms: ["flatbed", "dispatch", "recovery", "hills", "garage clearance", "ev transport"],
    neighborhoodsServed: [
      "SOMA / Yerba Buena",
      "Financial District",
      "Mission District",
      "Marina / Cow Hollow",
      "Pacific Heights",
      "Richmond District",
      "Sunset District",
      "Bayview / Hunters Point",
      "North Beach",
      "Tenderloin",
      "Potrero Hill",
      "Hayes Valley",
    ],
    freeways: ["US-101", "I-280", "I-80"],
    landmarks: ["Bay Bridge approaches", "Embarcadero & Ferry Building", "Golden Gate Park", "Salesforce Transit Center", "Moscone Center", "Lombard / Russian Hill", "Treasure Island / Yerba Buena Island"],
    confidencePoints: [
      { title: "Neighborhood-aware dispatch", body: "We capture garage height, one-way restrictions, and hill grade so the crew arrives with the right equipment plan." },
      { title: "Flatbed-first for sensitive drivetrains", body: "AWD, EV, and lowered vehicles are protected with transport methods designed to reduce rollback and binding risk." },
      { title: "One dispatcher, start to finish", body: "You are not bounced between call centers — the same voice tracks ETA, route changes, and on-scene updates." },
      { title: "Commercial & fleet capable", body: "Service vans, box trucks, and municipal-style units can be routed to medium- and heavy-duty resources when the job demands it." },
      { title: "Clear scope before hookup", body: "Dispatch confirms what we are doing, where we are going, and what to expect before any loading begins — no surprises at delivery." },
    ],
    commonScenarios: [
      "US-101 / Central Freeway merge breakdowns",
      "I-280 shoulder incidents near Glen Park / Balboa Park",
      "Underground garage extractions in SOMA high-rises",
      "Flatbed requests from Pacific Heights steep blocks",
      "EV transport after 12V or charging faults",
      "Post-accident staging near Embarcadero / Folsom corridors",
    ],
    faqs: [
      {
        q: "How fast can a truck reach me in San Francisco?",
        a: "Dispatch quotes a live ETA based on active units, traffic, and your exact address. Active-lane and safety-critical calls are prioritized.",
      },
      {
        q: "Do you recover vehicles from underground garages?",
        a: "Yes — when you call, share ceiling height, ramp pitch, and pillar spacing if you know them. We route low-clearance-capable flatbeds and plan extraction angles before arrival.",
      },
      {
        q: "Do you tow Teslas, Rivians, and other EVs?",
        a: "Yes. EVs are transported with flatbed-first methods to protect high-voltage systems and drivetrain components, with soft straps and wheel-focused securement.",
      },
      {
        q: "Can you tow from the Bay Bridge approach or downtown pinch points?",
        a: "Yes. We coordinate safe staging with CHP or parking control when needed and pick up at the nearest legal loading zone when shoulder access is not available.",
      },
      {
        q: "Do you handle commercial vans and small box trucks in SF?",
        a: "Yes. Describe vehicle height, weight class, and cargo type — we can route medium-duty equipment when the job exceeds light-duty limits.",
      },
      {
        q: "Will I know what happens before you load my car?",
        a: "Yes. Dispatch walks through the plan, securement approach, and drop-off details so you can make an informed decision before we begin.",
      },
      {
        q: "Are you available nights and weekends?",
        a: "Dispatch is 24/7. After-hours calls route the same way — live answers and active Bay Area coverage.",
      },
    ],
    images: { hero: img("light_hillside_recovery"), services: [img("light_luxury_flatbed"), img("light_rivian_ev"), img("medium_recology_street")], finalCta: img("light_suv_highway") },
    relatedCities: [
      { slug: "daly-city", anchorBlurb: "Fog belt & Skyline Blvd — same Peninsula dispatch desk" },
      { slug: "south-san-francisco", anchorBlurb: "SFO / biotech corridor — quick bridge routing" },
      { slug: "oakland", anchorBlurb: "East Bay hub when you need I-880 / port-side recovery" },
      { slug: "san-mateo", anchorBlurb: "Peninsula midpoint for CA-92 / US-101 swaps" },
      { slug: "redwood-city", anchorBlurb: "Redwood City dispatch anchor for mid-Peninsula" },
      { slug: "palo-alto", anchorBlurb: "Stanford / El Camino flatbed specialists nearby" },
    ],
    relatedGuides: [
      { slug: "sfo-vehicle-towed-what-to-do", title: "SFO vehicle towed guide" },
      { slug: "511-freeway-assist-vs-tow-truck-bay-area", title: "511 FSP vs tow truck" },
      { slug: "car-towed-san-francisco", title: "Car towed San Francisco" },
    ],
    serviceHighlights: [
      {
        title: "Hill-grade & tight-street flatbed recovery",
        body: "Russian Hill, Telegraph Hill, and Bernal grades need controlled winching and flatbed angles — not a rushed hook.",
        imageId: "light_hillside_recovery",
        featured: true,
      },
      {
        title: "SOMA & FiDi garage planning",
        body: "Low ceilings and tight turns are common — we pre-stage equipment and walk the path with you when possible.",
        imageId: "light_luxury_flatbed",
      },
      {
        title: "EV & performance car transport",
        body: "Flatbed-first securement for Tesla, Rivian, Porsche, and other sensitive drivelines.",
        imageId: "light_rivian_ev",
      },
    ],
    localKnowledge: [
      { icon: "MountainSnow", title: "Terrain we navigate", body: "Steep one-ways, cable-car corridors, and tourist-heavy blocks need patience and the right wheel lift / flatbed combo." },
      { icon: "Route", title: "Hot corridors", body: "US-101 / Central Freeway, I-280 approaches, and Bay Bridge on-ramps see frequent breakdown and fender-bender calls." },
      { icon: "Clock", title: "What we ask first", body: "Cross streets, garage vs curb, EV vs gas, automatic vs manual park, and whether wheels turn freely." },
      { icon: "ShieldCheck", title: "Why drivers trust us here", body: "Documented securement checks, and dispatch that stays on the line until you are safe." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "24/7", label: "Live dispatch answers" },
      { value: "Flatbed-first", label: "EV & AWD standard" },
      { value: "Bay Area", label: "Multi-hub backup routing" },
    ],
    testimonials: [
      {
        name: "Jordan M.",
        neighborhood: "SOMA",
        vehicle: "Tesla Model 3",
        quote: "They asked garage height before they sent a truck — crew arrived with a flatbed that actually fit. Dispatcher stayed on the line until the car was loaded.",
      },
      {
        name: "Priya K.",
        neighborhood: "Richmond District",
        vehicle: "BMW X3",
        quote: "Clear communication the whole time. No drama, no rush job — you could tell they knew the neighborhood streets.",
      },
      {
        name: "Chris L.",
        neighborhood: "Financial District",
        vehicle: "Mercedes Sprinter (fleet)",
        quote: "Our van was down on Embarcadero during rush hour. They coordinated staging and got us to our yard without slowing the team down.",
      },
    ],
    signatureColor: "orange",
    corridorCoverage: undefined,
  },
  {
    ...baseCity("daly-city", "Daly City"),
    heroKicker: "Skyline Blvd, Westlake & BART-adjacent coverage",
    metaTitle: "Daly City Towing & Flatbed Service | Skyline & 280 Corridor",
    metaDescription:
      "Daly City tow trucks for I-280, US-101, and residential hills. Live dispatch, flatbed for EV/AWD, and careful routing near BART. Call now.",
    h1: "Daly City Towing for Fog Belt Hills & Commuter Corridors",
    heroSubhead: "From Westlake to the Top of the Hill, dispatch routes crews who know Skyline curves and BART-adjacent congestion.",
    neighborhoodIntro:
      "Daly City blends dense residential hills with fast freeway access. We plan for fog, grade, and tight driveways — especially near Mission Street retail and the Serramonte corridor.",
    localIntro:
      "Breakdowns on Skyline or stalled traffic near Daly City BART need a crew that understands coastal moisture, brake fade on grades, and where to stage safely on Mission. Heavy Haulers keeps the questions practical — vehicle height, curb vs driveway, and whether you need a flatbed for AWD — so the first truck out is the right one.",
    primaryKeyword: "daly city towing",
    secondaryKeywords: ["tow truck daly city", "i-280 towing daly city", "flatbed towing daly city", "skyline blvd tow truck"],
    longTailKeywords: ["tow truck near daly city bart", "ev towing daly city", "serramonte towing", "westlake daly city tow"],
    lsiTerms: ["skyline", "bart", "fog", "flatbed", "dispatch", "grade"],
    neighborhoodsServed: ["Westlake", "Top of the Hill", "Serramonte", "St. Francis", "Original Daly City", "Bayshore", "Southern Hills", "Mission Street corridor"],
    freeways: ["I-280", "US-101", "CA-1"],
    landmarks: ["Daly City BART", "Cow Palace", "Serramonte Center", "John Daly Boulevard", "Skyline Blvd", "San Bruno Mountain trails access"],
    confidencePoints: [
      { title: "Hill & fog aware routing", body: "We factor visibility and grade when dispatching — coastal weather changes traction and staging points fast." },
      { title: "Flatbed-first for AWD crossovers", body: "Popular AWD SUVs in Daly City neighborhoods are protected with flatbed transport when conditions demand it." },
      { title: "BART-adjacent pickups", body: "We coordinate curb space near stations and busy arterials so you are not left blocking Mission Street traffic." },
      { title: "Live dispatcher continuity", body: "One contact updates ETA, driver details, and on-scene status — no phone-tree runaround." },
      { title: "Fleet-friendly coordination", body: "Commercial vans and contractor trucks along Mission can be routed to medium-duty support when needed." },
    ],
    commonScenarios: [
      "I-280 shoulder stalls near Daly City / Colma",
      "US-101 slowdowns near Geneva Ave exits",
      "Residential driveway winch-outs on steep grades",
      "Flat tires and brake issues on Skyline Blvd",
      "EV flatbed requests from Serramonte retail lots",
    ],
    faqs: [
      { q: "How fast is service in Daly City?", a: "You get a live ETA from dispatch based on traffic on I-280 / US-101 and which unit is closest to your neighborhood." },
      { q: "Do you tow from Skyline Blvd?", a: "Yes — tell us mile marker or nearest cross street, which way you were headed, and whether all wheels roll." },
      { q: "Can you pick up near Daly City BART?", a: "Yes. We will guide you to the safest staging point and keep dispatch updated if police or parking staff need to be involved." },
      { q: "Do you transport EVs?", a: "Flatbed-first methods are standard for EVs to protect batteries and drivetrain components." },
      { q: "What if I am on a steep driveway?", a: "We may use controlled winching plus flatbed — share photos if you can so dispatch plans the crew and gear." },
      { q: "Are you available late night?", a: "Yes — 24/7 live dispatch for Daly City and Peninsula backup hubs." },
    ],
    images: { hero: img("light_suv_tree_lined"), services: [img("light_suv_highway"), img("light_rivian_ev"), img("light_ram_truck")], finalCta: img("light_accident_recovery") },
    relatedCities: [
      { slug: "san-francisco", anchorBlurb: "SF hills & garages — same dispatch network" },
      { slug: "south-san-francisco", anchorBlurb: "Industrial City & Oyster Point nearby" },
      { slug: "san-mateo", anchorBlurb: "Peninsula bridge routing toward CA-92" },
      { slug: "burlingame", anchorBlurb: "Broadway corridor & SFO approach" },
      { slug: "redwood-city", anchorBlurb: "Mid-Peninsula dispatch anchor" },
      { slug: "palo-alto", anchorBlurb: "Stanford / El Camino flatbed routing" },
    ],
    serviceHighlights: [
      { title: "Skyline & coastal grade recovery", body: "Controlled approaches for fog-prone curves and limited shoulder space.", imageId: "light_suv_mountain", featured: true },
      { title: "Commuter corridor towing", body: "I-280 and US-101 incidents with safe merge assistance guidance from dispatch.", imageId: "light_suv_highway" },
      { title: "EV & hybrid flatbed", body: "Protective loading for Prius Prime, Tesla, and other electrified daily drivers.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "MapPin", title: "Where we stage", body: "Mission Street, John Daly Blvd, and Serramonte Blvd have different curb rules — we pick the safest legal spot." },
      { icon: "Route", title: "Corridors we know", body: "I-280 / 19th Ave transitions and US-101 / I-380 splits are frequent call zones." },
      { icon: "Car", title: "Vehicle specifics", body: "AWD hatchbacks and compact SUVs are common — we default to flatbed when tires or transfer cases are compromised." },
      { icon: "ShieldCheck", title: "Trust signals", body: "DOT-minded crews, documented tie-down checks, and dispatch recordings for accountability." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Flatbed-ready", label: "EV & AWD coverage" },
      { value: "24/7", label: "Live answers" },
      { value: "Peninsula", label: "Multi-hub routing" },
    ],
    testimonials: [
      { name: "Angela R.", neighborhood: "Westlake", vehicle: "Subaru Outback", quote: "Fog was heavy on Skyline — they still found us fast and walked us through the flatbed process calmly." },
      { name: "Marcus T.", neighborhood: "Serramonte", vehicle: "Toyota Prius", quote: "Dead hybrid battery. Dispatcher knew exactly what to ask and sent a truck that could handle the parking lot angle." },
      { name: "Elena V.", neighborhood: "Top of the Hill", vehicle: "Honda CR-V", quote: "Steep driveway winch-out without a scratch. Professional crew start to finish." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("south-san-francisco", "South San Francisco"),
    heroKicker: "Biotech row, Oyster Point & US-101 industrial belt",
    metaTitle: "South San Francisco Towing | SFO Corridor & 101 Service",
    metaDescription:
      "South City towing for US-101, I-380, and industrial fleets. Live dispatch, flatbed EV transport, and medium-duty when you need muscle.",
    h1: "South San Francisco Towing for SFO Corridor & Industrial Fleets",
    heroSubhead: "Dispatch knows Oyster Point, Lindenville, and the US-101 merge — built for fleet vans, box trucks, and commuter breakdowns.",
    neighborhoodIntro:
      "South San Francisco blends biotech campuses with heavy industrial access. We route for loading docks, tight yard gates, and high-volume commuter lanes toward SFO and the Peninsula.",
    localIntro:
      "When a delivery van dies at Oyster Point or a box truck blocks a warehouse apron, minutes matter. Heavy Haulers pairs South City geography with fleet-aware dispatch — asking axle weight, dock height, and whether forklifts are available — so we send a crew that can execute without a second roll.",
    primaryKeyword: "south san francisco towing",
    secondaryKeywords: ["tow truck south san francisco", "us-101 towing ssf", "flatbed south city", "industrial towing south san francisco"],
    longTailKeywords: ["oyster point towing", "sfo cargo area tow truck", "genentech corridor towing", "i-380 breakdown tow"],
    lsiTerms: ["fleet", "us-101", "industrial", "flatbed", "medium duty", "dispatch"],
    neighborhoodsServed: ["Oyster Point", "Lindenville", "Sunshine Gardens", "Paradise Valley", "Sign Hill", "Brentwood (SSF)", "Downtown SSF", "Southwood"],
    freeways: ["US-101", "I-380", "I-280"],
    landmarks: ["SSF Sign / Industrial City", "Genentech campus area", "SFO north cargo approaches", "Point San Bruno Park", "Costco Business Center corridor"],
    confidencePoints: [
      { title: "Industrial gate literacy", body: "We ask about yard rules, PPE requirements, and dock numbers so drivers check in cleanly." },
      { title: "Medium-duty when light is not enough", body: "Loaded vans and small box trucks route to the right GVWR equipment." },
      { title: "US-101 merge expertise", body: "Shoulder pickups near I-380 and San Bruno Ave need coordinated staging — dispatch guides you." },
      { title: "Flatbed for EV & luxury commuters", body: "Tesla, Lucid, and BMW daily drivers get flatbed-first handling." },
      { title: "Transparent handoff", body: "You know who is coming, what they are driving, and what happens before hookup." },
    ],
    commonScenarios: [
      "US-101 commuter breakdowns near South Airport Blvd",
      "I-380 tire / cooling failures near SFO",
      "Biotech fleet vans at Oyster Point",
      "Warehouse apron winch-outs",
      "EV flatbed from downtown SSF charging lots",
    ],
    faqs: [
      { q: "Do you tow near SFO?", a: "Yes — tell us terminal area or cargo road if applicable; we coordinate legal staging and keep dispatch updated on airport traffic patterns." },
      { q: "Can you handle light box trucks?", a: "Yes. Describe GVWR, height, and load — we route medium-duty wreckers when needed." },
      { q: "Do you offer flatbed towing?", a: "Standard for AWD, EV, and many luxury vehicles to reduce drivetrain stress." },
      { q: "What if I am stuck in an industrial yard?", a: "Share gate codes or guard booth instructions when allowed; we plan winch direction before arrival." },
      { q: "Are you available 24/7?", a: "Live dispatch around the clock for South City and Peninsula backups." },
      { q: "How do I get an ETA?", a: "Call dispatch — we provide a live window and update you if traffic on 101 shifts the plan." },
    ],
    images: { hero: img("medium_commercial_truck_recovery"), services: [img("light_rivian_ev"), img("medium_att_service_truck"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-francisco", anchorBlurb: "Downtown SF & Bay Bridge routing" },
      { slug: "daly-city", anchorBlurb: "Skyline & BART-adjacent pickups" },
      { slug: "san-mateo", anchorBlurb: "CA-92 bridge toward mid-Peninsula" },
      { slug: "burlingame", anchorBlurb: "Broadway / Rollins corridor" },
      { slug: "redwood-city", anchorBlurb: "Port & downtown dispatch anchor" },
      { slug: "fremont", anchorBlurb: "East Bay auto row & 880 corridor" },
    ],
    serviceHighlights: [
      { title: "Fleet & utility van recovery", body: "Telecom and contractor vans staged with cable reel awareness and height checks.", imageId: "medium_att_service_truck", featured: true },
      { title: "101 / 380 commuter rescue", body: "Fast shoulder assessments with CHP coordination when required.", imageId: "light_suv_highway" },
      { title: "EV flatbed commuter coverage", body: "Protective loading for daily EV drivers along the biotech belt.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Building2", title: "Industrial yards", body: "Oyster Point and Centennial Way have different traffic patterns — we plan entry and exit before we arrive." },
      { icon: "Route", title: "Freeway pressure points", body: "US-101 at I-380 and San Bruno Ave see frequent thermal failures during climb." },
      { icon: "Truck", title: "Equipment matching", body: "We align wreckers to GVWR so you are not left with an under-rated truck." },
      { icon: "ShieldCheck", title: "Accountability", body: "DOT-compliant securement and photo-ready documentation for fleet managers." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Fleet-ready", label: "Medium-duty routing" },
      { value: "24/7", label: "Live dispatch" },
      { value: "SFO-adjacent", label: "Corridor experience" },
    ],
    testimonials: [
      { name: "Kevin P.", neighborhood: "Oyster Point", vehicle: "Ford Transit (fleet)", quote: "They understood our guard booth process and still hit a tight ETA — huge for patient samples on ice." },
      { name: "Sandra H.", neighborhood: "Lindenville", vehicle: "Chevy Bolt", quote: "Flatbed showed up knowing it was an EV. No lectures, just professional loading." },
      { name: "Diego F.", neighborhood: "Sign Hill", vehicle: "RAM 1500", quote: "101 shoulder at dusk — dispatcher stayed on the line until the driver waved me over." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("san-mateo", "San Mateo"),
    heroKicker: "Dispatched from First Avenue in downtown San Mateo",
    metaTitle: "San Mateo Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and heavy trucks in San Mateo 24 hours a day from First Avenue downtown, covering US 101, Highway 92 and El Camino Real.",
    h1: "San Mateo Towing, Based Downtown on First Avenue",
    heroSubhead: "A local crew for breakdowns on 101 and 92, cars that will not start at home, and trucks that need a bigger wrecker.",
    localIntro: "Heavy Haulers works San Mateo from 403 1st Avenue downtown, a few blocks from the Caltrain station and about a mile from US 101. San Mateo is where Highway 92 crosses 101 on its way to the San Mateo Bridge, so we see a steady mix of freeway breakdowns, commuter cars and delivery vehicles, along with tows from apartment garages and the residential streets west of El Camino Real. Call the San Mateo line and the dispatcher will match the truck to the vehicle and give you a quote before anything moves.",
    neighborhoodIntro: "We tow across San Mateo: downtown, Hillsdale and Bay Meadows, Shoreview, the Baywood and Aragon neighborhoods, the hills near the College of San Mateo and the office parks east of 101. We pick up on US 101, Highway 92 and I-280 where they pass the city and deliver to shops anywhere on the Peninsula or across the bay.",
    confidencePoints: [
      {
        "title": "Downtown base",
        "body": "Trucks leave from First Avenue, so downtown, the Caltrain corridor and the 101 on ramps at 3rd Avenue are very close."
      },
      {
        "title": "Flatbeds for city cars",
        "body": "Many cars here are electric, all wheel drive or low to the ground. Those go on a flatbed rather than being pulled on two wheels."
      },
      {
        "title": "Bigger trucks when needed",
        "body": "Delivery vans, box trucks, buses and tractor trailers are handled with medium and heavy duty wreckers from the same dispatch."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty and flatbed towing",
        "body": "Sedans, SUVs and pickups from driveways, apartment garages, Hillsdale Shopping Center and the freeway shoulder, towed to your shop, dealer or home.",
        "imageId": "light_suv_tree_lined",
        "featured": true
      },
      {
        "title": "EV towing",
        "body": "Electric vehicles are loaded on a flatbed with all four wheels off the road. Tell dispatch if the car will not shift into neutral or tow mode.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Delivery vans, utility trucks and box trucks that serve downtown businesses and the office parks along 101.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Buses, motorhomes and tractor trailers on US 101 and Highway 92, including the tight ramps where the two freeways meet.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Construction machines, lifts and generators moved to and from job sites around San Mateo.",
        "imageId": "heavy_cat_dozer_golden_hour"
      }
    ],
    commercialIntro: "Commercial drivers should know two things about San Mateo. Caltrans notes that the loop from westbound 92 to southbound 101 is a tight turn for trucks, and it is a common place for trouble. And the city does not allow commercial or oversized vehicles to be parked on residential streets, though an oversized vehicle waiting for a tow or an emergency repair is allowed up to eight hours. If a work truck is down, call with its weight and location and we will send a wrecker that fits.",
    localGuide: [
      {
        "title": "Breakdowns on 101, 92 and the bridge",
        "body": "The Freeway Service Patrol covers US 101 and the Highway 92 freeway approach through San Mateo on weekdays from 5:30 a.m. to 7:30 p.m. Dial 511 and say \"Freeway Assist\" for a free tire change, jump start, water or a gallon of fuel. If the car still will not run, the patrol tows it to the nearest safe place off the freeway picked by CHP, not to a repair shop. The San Mateo Bridge is handled separately by Caltrans. After the vehicle is off the freeway or bridge, call us to take it where it needs to go.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      },
      {
        "title": "If San Mateo Police had your vehicle towed",
        "body": "Contact the San Mateo Police Department at 200 Franklin Parkway, 650-522-7700, during business hours, Monday through Friday from 8 a.m. to 5 p.m. You will need proof of current registration, and depending on why the vehicle was towed you may need to show a valid license or other paperwork, so ask before you go. You can request a hearing on the tow in person, in writing or by phone within 10 days of the date on the notice.",
        "source": {
          "label": "San Mateo Police Department",
          "url": "https://cityofsanmateo.org/662/Contact-Us"
        }
      },
      {
        "title": "The 72 hour rule has a distance test",
        "body": "San Mateo can remove a vehicle parked on the street for 72 hours in a row. To count as moved, the vehicle has to be driven at least one city block, about a tenth of a mile. Pushing or rolling it a few feet does not count. That catches people whose car has stopped running. If yours will not start, having it towed to your driveway or a shop resets the problem for good.",
        "source": {
          "label": "City of San Mateo, Abandoned Vehicles",
          "url": "https://www.cityofsanmateo.org/685/Abandoned-Vehicles"
        }
      },
      {
        "title": "Downtown garages close overnight",
        "body": "The city's downtown garages and lots are closed from 2 a.m. to 5 a.m. If your car is in one and will not start late at night, plan the tow for before 2 or after 5. On US 101 the express lanes charge tolls on weekdays from 5 a.m. to 8 p.m.",
        "source": {
          "label": "City of San Mateo, Downtown Parking Facilities",
          "url": "https://www.cityofsanmateo.org/4123/Downtown-Parking-Facilities"
        }
      }
    ],
    commonScenarios: [
      "Stalls on US 101 near the 92 interchange",
      "Overheated cars on the Highway 92 grade",
      "Electric cars that will not wake up in a garage",
      "Collision tows from El Camino Real",
      "Dead batteries at Caltrain and shopping center lots",
      "Delivery vans and box trucks downtown"
    ],
    responseNote: "San Mateo calls are dispatched from First Avenue. Response time usually starts at about 15 minutes and can be shorter for downtown and nearby streets when a truck is free. Backups on 92 toward the bridge, calls up in the hills and heavy duty jobs add time. Dispatch gives you an estimate when you call, and it is an estimate rather than a guarantee.",
    faqs: [
      {
        "q": "Can you tow me off the San Mateo Bridge?",
        "a": "Caltrans responds to stalls on the bridge itself; dial 511 for Freeway Assist or 911 if you are in danger. Once your vehicle has been moved off the span, we can tow it from there to a shop or home."
      },
      {
        "q": "My car is in a downtown San Mateo garage and will not start. Can you get it out?",
        "a": "Usually, yes. Tell us which garage and level. City garages are closed between 2 and 5 a.m., so we schedule around that."
      },
      {
        "q": "Do you tow from the Hillsdale or downtown Caltrain stations?",
        "a": "Yes. Give dispatch the station and where in the lot the car is parked."
      },
      {
        "q": "Will you take my car to a shop outside San Mateo?",
        "a": "Yes. We tow to shops and dealers in Burlingame, Belmont, Redwood City and anywhere else on the Peninsula, and across the bridge to the East Bay."
      },
      {
        "q": "Can a broken down RV wait on the street for a tow?",
        "a": "San Mateo does not allow oversized vehicles on residential streets, but its code makes an exception of up to eight hours for emergency repairs or waiting for a tow. Call early so we can get there inside that window."
      }
    ],
    primaryKeyword: "san mateo towing",
    images: { hero: img("light_suv_tree_lined"), services: [img("light_luxury_flatbed"), img("light_rivian_ev"), img("medium_att_service_truck")], finalCta: img("light_suv_highway") },
    relatedCities: [
      { slug: "burlingame", anchorBlurb: "Broadway / Rollins & Millbrae ave" },
      { slug: "redwood-city", anchorBlurb: "Port & Sequoia Hospital corridor" },
      { slug: "palo-alto", anchorBlurb: "Stanford & Sand Hill Road" },
      { slug: "san-francisco", anchorBlurb: "North on 101 toward SF" },
      { slug: "fremont", anchorBlurb: "East over Dumbarton / 880" },
      { slug: "daly-city", anchorBlurb: "North toward SF fog belt" },
    ],
    relatedGuides: [
      { slug: "san-mateo-county-vehicle-release", title: "San Mateo County vehicle release" },
      { slug: "ca-92-breakdown-san-mateo-towing", title: "CA-92 breakdown towing" },
      { slug: "flatbed-ev-towing-san-mateo-checklist", title: "Flatbed EV towing checklist" },
      { slug: "san-mateo-caltrain-tow-truck-pickup", title: "Caltrain San Mateo tow pickup" },
    ],
    testimonials: [
      { name: "Lauren B.", neighborhood: "Bay Meadows", vehicle: "Tesla Model Y", quote: "Charging fault stranded me near Whole Foods — flatbed was there before rush hour exploded." },
      { name: "Omar N.", neighborhood: "Hillsdale", vehicle: "Honda Odyssey", quote: "Transmission gave out in the parking structure ramp. Driver knew exactly how to angle the winch." },
      { name: "Grace W.", neighborhood: "Aragon", vehicle: "BMW 4 Series", quote: "They treated the car like it was their own — soft straps, slow and steady." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("redwood-city", "Redwood City"),
    heroKicker: "Dispatched from Marshall Street in downtown Redwood City",
    metaTitle: "Redwood City Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "24/7 towing in Redwood City from the Heavy Haulers base on Marshall Street. Flatbeds for cars and EVs, wreckers for work trucks, and service to the port area.",
    h1: "Redwood City Towing From Marshall Street to the Port",
    heroSubhead: "Cars, EVs and commercial trucks towed across Redwood City by a crew based downtown.",
    localIntro: "Heavy Haulers is based at 1320 Marshall Street in downtown Redwood City, close to the county government center and a short drive from US 101. Redwood City has two sides. West of the freeway are downtown, El Camino Real and neighborhoods that climb toward I-280. East of it are Seaport Boulevard, the Port of Redwood City and Redwood Shores. We tow on both sides, with flatbeds for passenger cars and wreckers for the commercial trucks that work the port and industrial area.",
    neighborhoodIntro: "We tow throughout Redwood City, including downtown, Mount Carmel, Woodside Plaza, Farm Hill, Emerald Hills, Redwood Shores and the Seaport area, along with neighboring North Fair Oaks. We pick up on US 101, Woodside Road and I-280 and take vehicles to shops anywhere on the Peninsula.",
    confidencePoints: [
      {
        "title": "A downtown address",
        "body": "Starting from Marshall Street puts our trucks a few blocks from most downtown calls and a few minutes from the Whipple Avenue and Woodside Road ramps to 101."
      },
      {
        "title": "Used to the port",
        "body": "Seaport Boulevard is a working truck route. We send medium and heavy duty wreckers there for vans, dump trucks and tractor trailers."
      },
      {
        "title": "Careful in the hills",
        "body": "Streets in Emerald Hills are narrow and steep. Tell dispatch the slope and the driveway and we send a truck that can work in the space."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty and flatbed towing",
        "body": "Cars, SUVs and pickups from homes, downtown garages, El Camino Real and the 101 shoulder, taken to the shop, dealer or address you name.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "EV towing",
        "body": "Electric cars are carried on a flatbed. Let the dispatcher know the model and whether it will go into neutral or tow mode.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Cargo vans, service trucks and box trucks from downtown businesses and the industrial streets east of 101.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers, dump trucks and buses on US 101, Woodside Road and Seaport Boulevard.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Pumps, generators, forklifts and construction machines moved between yards and job sites around the port and the Peninsula.",
        "imageId": "medium_industrial_pump"
      }
    ],
    commercialIntro: "The Port of Redwood City covers about 120 acres off Seaport Boulevard, and trucks reach it through the interchange where US 101 meets Seaport Boulevard and Woodside Road. That interchange backs up, sometimes onto the freeway, and a truck that stalls there needs to be cleared quickly. Call with the truck's weight, its load and exactly where it is, and we send a wrecker to match.",
    localGuide: [
      {
        "title": "Broken down on 101 or 280",
        "body": "The Freeway Service Patrol covers US 101 through Redwood City and I-280 to the west on weekdays from 5:30 a.m. to 7:30 p.m. Dial 511 and say \"Freeway Assist\". Help is free and covers quick fixes such as a tire change or a jump start. If the vehicle cannot be fixed on the spot it is moved to the nearest safe location chosen by CHP, not to a shop. From there, or any time outside those hours, we can tow it where you want it to go.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      },
      {
        "title": "If Redwood City Police had your car towed",
        "body": "Vehicle releases are issued by the Redwood City Police Records Unit, Monday through Friday from 8 a.m. to 5:30 p.m. except city holidays. The department is at 1301 Maple Street and the number is 650-780-7100. Ask what documents your case needs before you go. State law also gives the owner 10 days from the date on the notice to request a hearing on the tow.",
        "source": {
          "label": "Redwood City Police Records Unit",
          "url": "https://www.redwoodcity.org/departments/police-department/police-divisions/administration-division/records-unit"
        }
      },
      {
        "title": "Street cleaning downtown",
        "body": "Most Redwood City neighborhoods are swept every two weeks. On parts of Douglas Avenue, Broadway, Beech Street, Marshall Street and Maple Street, parking is not allowed from 7 to 9 a.m. on cleaning days and the rule is enforced. If your car has broken down on one of those blocks, have it moved before the morning window.",
        "source": {
          "label": "Redwood City street cleaning",
          "url": "https://www.redwoodcity.org/departments/public-works/streets/street-cleaning-services"
        }
      },
      {
        "title": "Parking at the county center",
        "body": "Visitors and jurors at the San Mateo County government center park at 440 Middlefield Road and jurors have to use the designated spaces and display a permit; cars parked without authorization can be ticketed or towed. On US 101 the express lanes charge tolls on weekdays from 5 a.m. to 8 p.m.",
        "source": {
          "label": "San Mateo County Superior Court juror parking",
          "url": "https://sanmateo.courts.ca.gov/system/files/jury/juryparking.pdf"
        }
      }
    ],
    commonScenarios: [
      "Stalls on US 101 near Woodside Road and Whipple Avenue",
      "Trucks and vans down on Seaport Boulevard",
      "Cars that will not start in downtown garages",
      "Electric cars with a dead battery in Redwood Shores",
      "Collision tows from El Camino Real",
      "Vehicles stuck on steep driveways in Emerald Hills"
    ],
    responseNote: "Redwood City trucks start from Marshall Street. Response time usually starts at about 15 minutes and can be less downtown when a truck is available. Traffic at the Woodside Road interchange, calls in the hills or in Redwood Shores, and heavy duty jobs take longer. The dispatcher tells you what to expect before you agree, and that figure is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "Do you tow trucks at the Port of Redwood City?",
        "a": "Yes. Tell us which terminal or business on Seaport Boulevard you are at and any gate instructions, along with the truck's weight and load."
      },
      {
        "q": "Can you get up the narrow streets in Emerald Hills?",
        "a": "Yes. Describe the street and driveway when you call so we send a truck that fits and bring what is needed for a steep pull."
      },
      {
        "q": "Do you serve Redwood Shores?",
        "a": "Yes. It is part of Redwood City even though you reach it from Ralston Avenue or Holly Street, so tell dispatch you are in the Shores to get an accurate time."
      },
      {
        "q": "My car is in the Marshall or Jefferson garage downtown. Can you tow it?",
        "a": "Tell us the garage and level. The dispatcher will ask about the height at the entrance and plan how to bring the car out."
      },
      {
        "q": "Where can you take my car from Redwood City?",
        "a": "To any shop, dealer or home on the Peninsula, in San Jose or across the Dumbarton Bridge. Give us the address for a quote."
      }
    ],
    primaryKeyword: "redwood city towing",
    images: { hero: img("medium_industrial_pump"), services: [img("light_luxury_flatbed"), img("light_rivian_ev"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-mateo", anchorBlurb: "Hillsdale & 92 bridge routing" },
      { slug: "palo-alto", anchorBlurb: "Stanford & Sand Hill" },
      { slug: "menlo-park", anchorBlurb: "Willow Rd & FB corridor" },
      { slug: "fremont", anchorBlurb: "Dumbarton / 880 East Bay" },
      { slug: "mountain-view", anchorBlurb: "South on 101 toward Shoreline" },
      { slug: "san-francisco", anchorBlurb: "North on 101 toward SF" },
    ],
    relatedGuides: [
      { slug: "commercial-towing-redwood-city-seaport", title: "Redwood City Seaport commercial towing" },
      { slug: "san-mateo-county-vehicle-release", title: "San Mateo County vehicle release" },
    ],
    testimonials: [
      { name: "Hector S.", neighborhood: "North Fair Oaks", vehicle: "Ford F-150", quote: "Seaport detour killed my radiator — they navigated industrial traffic like locals." },
      { name: "Mei L.", neighborhood: "Redwood Shores", vehicle: "Audi e-tron", quote: "Flatbed operator knew EV tie-down points without me saying a word." },
      { name: "Tom R.", neighborhood: "Edgewood", vehicle: "Toyota Tacoma", quote: "Tight driveway angle — still no scuffs on the planter boxes. Impressive." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("palo-alto", "Palo Alto"),
    heroKicker: "Stanford, University Ave & Sand Hill EV focus",
    metaTitle: "Palo Alto Towing | Stanford, EV Flatbed & 101/280",
    metaDescription:
      "Palo Alto tow trucks for US-101, I-280, and campus-adjacent pickups. Live dispatch, white-glove flatbed for EVs & exotics, and discreet service.",
    h1: "Palo Alto Towing for Stanford, Sand Hill & El Camino Real",
    heroSubhead: "Dispatch routes crews trained for low-clearance garages, high-value EVs, and Sand Hill commute pressure.",
    neighborhoodIntro:
      "Palo Alto demands discretion and precision — from University Ave retail to Stanford Hospital traffic and Sand Hill venture offices.",
    localIntro:
      "A dead Model S outside a Sand Hill firm or a bent wheel on Embarcadero near the baylands needs more than a generic hook. Heavy Haulers emphasizes flatbed-first transport, soft-strap discipline, and calm communication when clients are on speaker with their insurance agent. We treat Palo Alto as a premium corridor, not a cookie-cutter tow.",
    primaryKeyword: "palo alto towing",
    secondaryKeywords: ["tow truck palo alto", "stanford towing", "flatbed palo alto", "sand hill road tow"],
    longTailKeywords: ["ev towing palo alto", "university ave tow truck", "california ave towing", "luxury car tow palo alto"],
    lsiTerms: ["stanford", "sand hill", "flatbed", "ev", "luxury", "dispatch"],
    neighborhoodsServed: ["Downtown Palo Alto", "Old Palo Alto", "Professorville", "Barron Park", "Green Acres", "Southgate", "Evergreen Park", "Midtown", "Stanford (adjacent)", "Embarcadero corridor"],
    freeways: ["US-101", "I-280", "Oregon Expy / arterial network"],
    landmarks: ["Stanford University", "Stanford Shopping Center", "Palo Alto Caltrain", "Sand Hill Road", "California Ave", "Mitchell Park"],
    confidencePoints: [
      { title: "White-glove flatbed discipline", body: "High-value vehicles get soft straps, low-angle ramps, and patient loading." },
      { title: "Campus-adjacent etiquette", body: "We respect Stanford traffic patterns, bike lanes, and pedestrian-heavy crossings." },
      { title: "EV fluency", body: "Tesla, Lucid, Rivian — we confirm tow mode and power state before rolling." },
      { title: "Sand Hill timing honesty", body: "When 280 backs up, we reset ETAs immediately — no ghost trucks." },
      { title: "Insurance-friendly documentation", body: "Photos and strap placement notes available for claims packets." },
    ],
    commonScenarios: [
      "Sand Hill Road EV flatbed requests",
      "University Ave retail lot pickups",
      "I-280 incidents near Page Mill / Alpine",
      "Garage extractions downtown",
      "Hospital-adjacent staging",
    ],
    faqs: [
      { q: "Do you tow exotics and low cars?", a: "Yes — mention ground clearance and aftermarket lips; we bring boards and longer ramps when needed." },
      { q: "Can you pick up at Stanford?", a: "Yes — follow campus traffic rules; share the nearest gate or lot name and any permit requirements." },
      { q: "How do you tow Teslas?", a: "Flatbed-first with tow mode guidance; we avoid dragging drive wheels on performance trims." },
      { q: "What if I am on Sand Hill at rush hour?", a: "We coordinate staging in turnout pockets and update ETA as 280 fluctuates." },
      { q: "Do you handle commercial vans?", a: "Yes — describe height/weight for proper equipment assignment." },
      { q: "Are you discreet for executive vehicles?", a: "Yes — unmarked options can be discussed with dispatch depending on availability." },
    ],
    images: { hero: img("light_luxury_flatbed"), services: [img("light_rivian_ev"), img("light_suv_tree_lined"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "menlo-park", anchorBlurb: "Willow & El Camino twin city routing" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & 101 southbound" },
      { slug: "redwood-city", anchorBlurb: "North on 101 toward Seaport" },
      { slug: "cupertino", anchorBlurb: "West on 280 toward Apple campus" },
      { slug: "san-jose", anchorBlurb: "South on 101 / 280 trunk" },
      { slug: "san-francisco", anchorBlurb: "North on 101 toward SF" },
    ],
    relatedGuides: [
      { slug: "low-clearance-garage-towing-palo-alto", title: "Low clearance garage towing" },
      { slug: "flatbed-ev-towing-san-mateo-checklist", title: "Flatbed EV towing checklist" },
    ],
    serviceHighlights: [
      { title: "Luxury & exotic flatbed", body: "Mercedes, Porsche, Ferrari-friendly ramp angles and strap routing.", imageId: "light_luxury_flatbed", featured: true },
      { title: "EV Sand Hill coverage", body: "Rivian, Tesla, Lucid — flatbed-first with power-state checks.", imageId: "light_rivian_ev" },
      { title: "Campus & hospital staging", body: "Calm communication for family pickups near medical centers.", imageId: "light_suv_tree_lined" },
    ],
    localKnowledge: [
      { icon: "Car", title: "High-value habits", body: "We default to photos before touch and after securement." },
      { icon: "Route", title: "280 vs 101", body: "We choose approach based on time-of-day — dispatch explains the route tradeoff." },
      { icon: "Clock", title: "Rush reality", body: "Sand Hill and Oregon Expy compete for attention — we pick the faster legal path." },
      { icon: "ShieldCheck", title: "Trust", body: "Careful securement and clear updates on every call." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "EV-first", label: "Flatbed standard" },
      { value: "24/7", label: "Live dispatch" },
      { value: "White-glove", label: "Luxury discipline" },
    ],
    testimonials: [
      { name: "Alexandra P.", neighborhood: "Old Palo Alto", vehicle: "Porsche 911", quote: "They brought boards without me asking. That is the attention to detail you want." },
      { name: "Daniel K.", neighborhood: "Barron Park", vehicle: "Lucid Air", quote: "Tow mode walk-through on the phone — driver knew the sequence cold." },
      { name: "Rita S.", neighborhood: "Midtown", vehicle: "Lexus RX", quote: "Professional, quiet, fast. Felt more like concierge than towing." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("burlingame", "Burlingame"),
    heroKicker: "Broadway, Rollins & SFO-adjacent retail",
    metaTitle: "Burlingame Towing | Broadway, 101 & Millbrae Ave",
    metaDescription:
      "Burlingame tow trucks for US-101, El Camino, and Broadway retail. Live dispatch, flatbed EV moves, and hotel / airport-adjacent pickups.",
    h1: "Burlingame Towing Along Broadway & the 101 Peninsula Spine",
    heroSubhead: "From Rollins Rd logistics to Broadway dining rows, dispatch routes crews who respect hotel traffic and tight retail parking.",
    neighborhoodIntro:
      "Burlingame mixes upscale retail with airport-adjacent logistics. We plan for Rollins industrial pockets, El Camino commuter stalls, and hotel driveways.",
    localIntro:
      "When a guest’s car dies at a Broadway hotel or a contractor van blocks a Rollins loading zone, you need calm professionals who know Burlingame curb politics. Heavy Haulers dispatches with questions about clearance, bell stand coordination, and whether flatbed-first is required for AWD — so the fix feels invisible to foot traffic.",
    primaryKeyword: "burlingame towing",
    secondaryKeywords: ["tow truck burlingame", "broadway burlingame tow", "us-101 burlingame", "flatbed burlingame"],
    longTailKeywords: ["rollins rd towing", "burlingame ave tow truck", "millbrae ave towing", "sfo hotel tow burlingame"],
    lsiTerms: ["broadway", "rollins", "el camino", "flatbed", "hotel", "dispatch"],
    neighborhoodsServed: ["Easton Addition", "Ray Park", "Lyon Hoag", "Burlingame Gate", "Burlingame Hills", "Oak Grove Manor", "Country Club Manor", "Burlingame Terrace"],
    freeways: ["US-101", "I-280", "CA-92 approaches"],
    landmarks: ["Broadway retail row", "Burlingame Caltrain", "Rollins Rd industrial", "Washington Park", "SFO approach roads", "Bayfront / Old Bayshore Hwy"],
    confidencePoints: [
      { title: "Hotel & retail courtesy", body: "We coordinate with valets when possible and avoid blocking sidewalk cafes." },
      { title: "Rollins industrial fluency", body: "Box trucks and sprinters get GVWR-matched wreckers." },
      { title: "Flatbed-first for EV shoppers", body: "Tesla and Rivian owners frequent Broadway — we are ready." },
      { title: "Airport-adjacent timing", body: "We understand SFO approach surge — ETAs are reset with honesty." },
      { title: "Live dispatcher continuity", body: "No ghost ETAs — someone owns your call until release." },
    ],
    commonScenarios: [
      "Broadway / Primrose parking lot jump-starts gone wrong",
      "Rollins Rd fleet van overheats",
      "US-101 shoulder near Millbrae Ave",
      "Hotel driveway flatbed EV pickups",
      "El Camino Real breakdowns at red lights",
    ],
    faqs: [
      { q: "Can you pick up at my hotel on Broadway?", a: "Yes — share hotel name and whether valet can hold a spot; we minimize lobby disruption." },
      { q: "Do you tow EVs?", a: "Flatbed-first is standard for EVs." },
      { q: "What about Rollins Rd trucks?", a: "Describe GVWR and height — we route medium-duty when needed." },
      { q: "How fast near Caltrain?", a: "Live ETA based on El Camino and Broadway traffic." },
      { q: "Do you work nights?", a: "24/7 dispatch." },
      { q: "Can you store my vehicle?", a: "Dispatch can discuss short-term yard partners when needed." },
    ],
    images: { hero: img("light_suv_tree_lined"), services: [img("light_luxury_flatbed"), img("light_rivian_ev"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-mateo", anchorBlurb: "Hillsdale & 92 interchange" },
      { slug: "redwood-city", anchorBlurb: "Seaport & downtown RC" },
      { slug: "palo-alto", anchorBlurb: "Stanford & Sand Hill" },
      { slug: "menlo-park", anchorBlurb: "Willow Rd & Sand Hill offices" },
      { slug: "south-san-francisco", anchorBlurb: "SFO / 101 southbound" },
      { slug: "daly-city", anchorBlurb: "Skyline & BART-adjacent" },
    ],
    serviceHighlights: [
      { title: "Broadway retail recovery", body: "Tight angles, tourists on foot, and quick flatbed staging.", imageId: "light_suv_tree_lined", featured: true },
      { title: "Luxury sedan flatbed", body: "Low cars get ramp boards and measured clearance walks.", imageId: "light_luxury_flatbed" },
      { title: "101 commuter rescue", body: "Shoulder assist with CHP awareness.", imageId: "light_suv_highway" },
    ],
    localKnowledge: [
      { icon: "MapPin", title: "Parking realities", body: "Caltrain lots and Broadway angled parking need different strategies." },
      { icon: "Route", title: "SFO surge", body: "Rollins to 101 on-ramps spike during flight banks — we plan around them." },
      { icon: "Car", title: "EV density", body: "High EV ownership means flatbed-first is the default ask." },
      { icon: "ShieldCheck", title: "Professional finish", body: "Photo-ready securement for insurance and lease returns." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Hotel-smart", label: "Retail & valet aware" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Flatbed", label: "EV standard" },
    ],
    testimonials: [
      { name: "Victoria H.", neighborhood: "Easton Addition", vehicle: "Mercedes E-Class", quote: "They worked with our hotel valet flawlessly — felt seamless." },
      { name: "James O.", neighborhood: "Rollins area", vehicle: "Isuzu NPR", quote: "Right-sized truck for our box van. Dispatcher knew GVWR questions." },
      { name: "Nina C.", neighborhood: "Burlingame Gate", vehicle: "Tesla Model S", quote: "Flatbed operator was an EV pro — no anxiety, just execution." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("menlo-park", "Menlo Park"),
    heroKicker: "Willow Rd, Sand Hill & downtown El Camino",
    metaTitle: "Menlo Park Towing | Willow, Sand Hill & EV Flatbed",
    metaDescription:
      "Menlo Park tow trucks for Willow Rd, Sand Hill, and El Camino. Live dispatch, flatbed-first EV & luxury transport, and campus-aware routing.",
    h1: "Menlo Park Towing Between Sand Hill and Downtown El Camino",
    heroSubhead: "Dispatch routes crews who understand Willow Rd speed, Sand Hill EV density, and quiet neighborhood streets.",
    neighborhoodIntro:
      "Menlo Park is the spine between Palo Alto and Redwood City — venture offices, mature oaks, and tight residential lanes. We plan for tree canopy clearance and bike-heavy crossings.",
    localIntro:
      "Dead battery at a Sand Hill office or a flatbed request from a Willow Rd lab campus needs operators who respect NDAs and neighbor noise. Heavy Haulers keeps radios calm, headlights angled away from porches, and flatbed ramps slow on leaf-strewn streets.",
    primaryKeyword: "menlo park towing",
    secondaryKeywords: ["tow truck menlo park", "willow rd towing", "sand hill tow truck", "flatbed menlo park"],
    longTailKeywords: ["ev towing menlo park", "sharon heights towing", "belle haven tow truck", "stanford adjacent towing"],
    lsiTerms: ["willow", "sand hill", "el camino", "flatbed", "ev", "dispatch"],
    neighborhoodsServed: ["Downtown Menlo Park", "Allied Arts", "Sharon Heights", "Belle Haven", "Willows", "Suburban Park", "Felton Gables", "Stanford Hills (adjacent)"],
    freeways: ["US-101", "I-280", "Willow Rd / Alameda de las Pulgas arterials"],
    landmarks: ["Sand Hill Road", "Menlo-Atherton HS area", "Willow Road corridor", "Stanford linear park approaches", "El Camino Real", "Bedwell Bayfront"],
    confidencePoints: [
      { title: "Willow Rd speed awareness", body: "Fast arterial — we stage with cones and reflective discipline." },
      { title: "Sand Hill EV expertise", body: "Flatbed-first for high-torque EVs and luxury hybrids." },
      { title: "Residential tree clearance", body: "Oak canopy streets need height planning before we roll deep." },
      { title: "Quiet neighborhood respect", body: "Low idle, minimal horn, clear hand signals." },
      { title: "Transparent scope", body: "Dispatch confirms plan before hookup — always." },
    ],
    commonScenarios: [
      "Sand Hill EV flatbed office pickups",
      "Willow Rd rear-end collisions",
      "El Camino retail lot winch-outs",
      "Sharon Heights steep driveway assists",
      "Belle Haven corridor service vans",
    ],
    faqs: [
      { q: "Do you tow Teslas in Menlo Park?", a: "Yes — flatbed-first with tow mode guidance." },
      { q: "Can you navigate narrow streets?", a: "Tell us about parked cars on both sides — we may use spotters." },
      { q: "What about Sand Hill at 5 PM?", a: "We quote realistic ETAs based on 280 and Sand Hill stacking." },
      { q: "Do you handle commercial vans?", a: "Yes — GVWR questions up front." },
      { q: "Are you 24/7?", a: "Live dispatch always." },
      { q: "Can you pick up at an office campus?", a: "Yes — share building letter and nearest parking gate." },
    ],
    images: { hero: img("light_suv_tree_lined"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "palo-alto", anchorBlurb: "Stanford & University Ave" },
      { slug: "redwood-city", anchorBlurb: "Seaport & downtown RC" },
      { slug: "san-mateo", anchorBlurb: "Hillsdale & 92 bridge" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & 101 south" },
      { slug: "sunnyvale", anchorBlurb: "Lawrence Expressway & 101" },
      { slug: "burlingame", anchorBlurb: "Broadway & Rollins" },
    ],
    serviceHighlights: [
      { title: "Sand Hill EV flatbed", body: "Office parks, charging islands, and tight turnarounds.", imageId: "light_rivian_ev", featured: true },
      { title: "Luxury sedan care", body: "Low clearance and long wheelbases get ramp boards.", imageId: "light_luxury_flatbed" },
      { title: "Willow Rd rapid response", body: "Shoulder and median staging with safety-first discipline.", imageId: "light_suv_highway" },
    ],
    localKnowledge: [
      { icon: "Route", title: "Corridor choice", body: "101 vs El Camino vs Willow — dispatch picks the fastest legal approach." },
      { icon: "MountainSnow", title: "Weather", body: "Fog banks near the baylands change visibility — we adjust lighting and staging." },
      { icon: "Car", title: "EV density", body: "Assume flatbed unless you confirm 2WD and neutral tow approval." },
      { icon: "ShieldCheck", title: "Discretion", body: "Executive pickups with minimal fanfare when requested." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Sand Hill", label: "EV corridor fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Quiet ops", label: "Neighborhood respect" },
    ],
    testimonials: [
      { name: "Ethan W.", neighborhood: "Allied Arts", vehicle: "Tesla Model X", quote: "Tight turnaround at the office — they still made it look easy." },
      { name: "Sophie M.", neighborhood: "Sharon Heights", vehicle: "Range Rover", quote: "Steep driveway, zero drama. Dispatcher checked in twice unprompted." },
      { name: "Brian C.", neighborhood: "Belle Haven", vehicle: "Chevy Express", quote: "Commercial van, right-sized truck. Rare competence." },
    ],
    signatureColor: "warning",
  },
];
