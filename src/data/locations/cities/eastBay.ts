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

export const eastBayCityLocations: LocationData[] = [
  {
    ...baseCity("oakland", "Oakland"),
    heroKicker: "Port, I-880 & Lake Merritt — heavy-capable dispatch",
    metaTitle: "Oakland Towing & Recovery | Port, 880 & Flatbed Fleet",
    metaDescription:
      "Oakland tow trucks for I-880, I-580, and downtown. Live dispatch, port-aware routing, flatbed EV transport, and medium/heavy when loads demand it.",
    h1: "Oakland Towing Built for the Port, 880, and Lake Merritt Corridors",
    heroSubhead: "From West Oakland industrial yards to Piedmont Ave hills, dispatch routes East Bay crews who know CHP merge points and tight dock gates.",
    neighborhoodIntro:
      "Oakland mixes port logistics, freeway-intense commuting, and hillside neighborhoods. We plan for shoulder-less 880 segments, warehouse aprons, and Jack London nightlife traffic.",
    localIntro:
      "A blown coolant hose near the Coliseum or a box truck wedged at a Port of Oakland gate needs more than a random wrecker. Heavy Haulers dispatches with axle class, dock codes, and whether you are on an incline — so the first rig can execute without a second call. Flatbed-first stays the rule for EVs and AWD commuters crossing the Bay Bridge daily.",
    primaryKeyword: "oakland towing",
    secondaryKeywords: ["tow truck oakland", "i-880 towing oakland", "port of oakland tow", "flatbed oakland"],
    longTailKeywords: ["west oakland towing", "lake merritt tow truck", "jack london square towing", "ev flatbed oakland"],
    lsiTerms: ["port", "i-880", "flatbed", "fleet", "recovery", "dispatch"],
    neighborhoodsServed: ["Downtown Oakland", "Jack London Square", "West Oakland", "Lake Merritt", "Rockridge", "Temescal", "Fruitvale", "East Oakland", "Grand Lake", "Piedmont Ave corridor", "Coliseum area", "Brooklyn Basin"],
    freeways: ["I-880", "I-580", "I-980", "I-80 approaches"],
    landmarks: ["Port of Oakland", "Oakland-Alameda County Coliseum", "19th St BART", "MacArthur Maze approaches", "Tribune Tower", "Lake Merritt"],
    confidencePoints: [
      { title: "880 shoulder intelligence", body: "We coordinate safe staging when merge lanes vanish and traffic is still moving." },
      { title: "Port & industrial gate literacy", body: "TWIC-aware crews respect yard rules and communicate with dispatch for dock numbers." },
      { title: "Flatbed-first for EV & AWD", body: "Bay Bridge commuters and Teslas get protective loading patterns." },
      { title: "Medium/heavy when needed", body: "Loaded vans, small box trucks, and work trucks route to GVWR-matched equipment." },
      { title: "Live dispatcher ownership", body: "You are tracked from first ring to release — no black holes." },
    ],
    commonScenarios: [
      "I-880 active-lane overheating near High St",
      "MacArthur Maze approach collisions",
      "Port gate box truck winch-outs",
      "Lake Merritt curb breakdowns",
      "Rockridge hill parking extractions",
      "EV flatbed from downtown charging hubs",
    ],
    faqs: [
      { q: "How fast can you reach I-880 in Oakland?", a: "Dispatch assigns the nearest East Bay unit and quotes a live ETA based on traffic and active incidents." },
      { q: "Do you tow from the Port of Oakland?", a: "Yes — share gate, berth area if applicable, and height restrictions. We may need escort timing from your contact on site." },
      { q: "Can you handle EVs?", a: "Flatbed-first is standard; we confirm tow mode steps with you when applicable." },
      { q: "What about downtown one-way streets?", a: "We plan approach direction and staging with dispatch before arrival to avoid blocking intersections." },
      { q: "Do you recover commercial trucks?", a: "Yes — describe weight class and cargo; we scale wreckers accordingly." },
      { q: "Are you available 24/7?", a: "Live dispatch around the clock." },
      { q: "Will I know the plan before loading?", a: "Yes — dispatch confirms scope and securement approach before hookup." },
    ],
    images: { hero: img("medium_commercial_truck_recovery"), services: [img("light_rivian_ev"), img("light_suv_highway"), img("heavy_semi_box_trailer")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "berkeley", anchorBlurb: "I-80 / Ashby corridor & campus-adjacent" },
      { slug: "hayward", anchorBlurb: "Mission Blvd & San Mateo Bridge landing" },
      { slug: "fremont", anchorBlurb: "Auto Mall & Warm Springs BART" },
      { slug: "san-leandro", anchorBlurb: "Marina & Davis St industrial" },
      { slug: "richmond", anchorBlurb: "I-80 / refinery row toward Carquinez" },
      { slug: "san-francisco", anchorBlurb: "Bay Bridge toward SF" },
    ],
    relatedGuides: [
      { slug: "oakland-towed-vehicle-how-to-get-back", title: "Oakland towed vehicle release" },
      { slug: "oakland-tow-hearing-request", title: "Oakland tow hearing request" },
      { slug: "i-880-breakdown-hayward-guide", title: "I-880 breakdown guide" },
    ],
    serviceHighlights: [
      { title: "880 & Maze corridor recovery", body: "Heat failures, collisions, and shoulder-less staging with CHP coordination.", imageId: "light_suv_highway", featured: true },
      { title: "Port-side commercial towing", body: "Work trucks and equipment moves with yard-aware dispatch.", imageId: "medium_commercial_truck_recovery" },
      { title: "EV flatbed Oakland", body: "Protective loading for commuter EVs and rideshare hybrids.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Route", title: "880 realities", body: "Northbound near the maze and southbound near High St behave differently — we plan for both." },
      { icon: "Building2", title: "Industrial yards", body: "West Oakland aprons need clearance photos when possible." },
      { icon: "Truck", title: "GVWR matching", body: "We avoid sending underrated equipment to loaded trucks." },
      { icon: "ShieldCheck", title: "Safety culture", body: "OSHA-minded operators and reflective staging discipline." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Port-ready", label: "Industrial fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Heavy-capable", label: "When loads demand it" },
    ],
    testimonials: [
      { name: "Tanya R.", neighborhood: "Jack London", vehicle: "Ford Transit", quote: "Night shift breakdown at a warehouse gate — they navigated security and still kept the port road clear." },
      { name: "Leo G.", neighborhood: "Rockridge", vehicle: "Subaru Crosstrek", quote: "Flatbed on a steep block without touching my bumper — skill matters." },
      { name: "Imani J.", neighborhood: "Lake Merritt", vehicle: "Nissan Leaf", quote: "They knew Leaf tow mode quirks cold. Huge relief." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("hayward", "Hayward"),
    heroKicker: "Dispatched from our yard on Whipple Road",
    metaTitle: "Hayward Towing | 24/7 Flatbed and Heavy Duty | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, work trucks and semis in Hayward 24 hours a day from our yard on Whipple Road, including I-880 and the Highway 92 bridge approach.",
    h1: "Towing in Hayward From Our Whipple Road Yard",
    heroSubhead: "Cars, work trucks and big rigs towed across Hayward, from the hills to the industrial area west of 880.",
    localIntro: "Heavy Haulers runs trucks out of 2454 Whipple Road at the south end of Hayward, close to I-880. That puts us near the two places most Hayward calls come from: the 880 corridor and the warehouses and plants on the west side of town. We also tow in the neighborhoods along Mission Boulevard, downtown and up in the hills around Cal State East Bay. Tell the dispatcher what you drive and where it has to go, and they will send a flatbed, a medium duty wrecker or a heavy wrecker to match.",
    neighborhoodIntro: "We tow throughout Hayward: downtown, South Hayward, the Tennyson and Jackson corridors, the hills, the industrial district near the bay and the unincorporated pockets next door such as Fairview and Cherryland. Calls on I-880 and on the Highway 92 approach to the San Mateo Bridge are a regular part of the day.",
    confidencePoints: [
      {
        "title": "Close to 880",
        "body": "The Whipple Road yard sits beside the freeway, so a stall between Union City and San Lorenzo is a short run for us in either direction."
      },
      {
        "title": "Set up for work trucks",
        "body": "Hayward has a lot of freight. We keep medium and heavy duty wreckers available for vans, box trucks, tractors and trailers, not only passenger cars."
      },
      {
        "title": "Straight answers on timing",
        "body": "When the bridge approach or 880 is backed up, dispatch tells you so and gives you an estimate based on where the truck actually is."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty and flatbed towing",
        "body": "Commuter cars, SUVs and pickups from home driveways, BART parking lots, shopping centers and the freeway shoulder, taken to any shop or address you name.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "EV towing",
        "body": "Electric and all wheel drive vehicles are loaded on a flatbed so no wheels turn on the road. Let dispatch know if the car will not shift out of park.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Cargo vans, service trucks, box trucks and small buses, including vehicles that are loaded when they break down.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers and other heavy trucks on 880 and 92 and in the industrial district, including trucks that are jackknifed or off the pavement.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts, loaders, generators and other machinery moved between Hayward yards, plants and job sites.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Much of our Hayward work is commercial: delivery fleets, contractors and carriers running in and out of the industrial district. Hayward requires vehicles over three tons to stay on designated truck routes except for direct access to a pickup or delivery, and our wreckers follow the same routes when towing a heavy truck. Give dispatch the weight, the load and the yard or dock where the truck is sitting.",
    localGuide: [
      {
        "title": "Stalled on 880 or the bridge approach",
        "body": "On weekdays from 5:30 a.m. to 7:30 p.m. the Freeway Service Patrol covers I-880 and the Highway 92 approach through Hayward. Dial 511 and say \"Freeway Assist\" for free help with a flat, a dead battery or an empty tank. If the vehicle still will not run, the patrol tows it only to a safe drop spot off the freeway, not to a shop. On the San Mateo Bridge itself, Caltrans handles the response. Once you are off the freeway or the bridge, we can tow the vehicle to where it needs to go.",
        "source": {
          "label": "511.org Freeway Assist",
          "url": "https://511.org/511phone/assist"
        }
      },
      {
        "title": "If Hayward Police had your vehicle towed",
        "body": "The Hayward Police front counter is at 300 W. Winton Avenue. If you believe the tow was not valid, the registered or legal owner can ask for a hearing by calling 510-293-7223 and leaving a name, plate number and callback number. State law gives you 10 days from the date on the notice to ask. After the release is sorted out, we can move the vehicle from the storage yard if it does not run.",
        "source": {
          "label": "City of Hayward tow hearings",
          "url": "https://www.hayward-ca.gov/services/city-services/towed-or-impounded-vehicle-hearings"
        }
      },
      {
        "title": "The 72 hour rule and commercial parking",
        "body": "Hayward's traffic code does not allow a vehicle to be stored on a street or alley for more than 72 hours in a row, and it can be removed after that. Commercial vehicles are also restricted on residential streets except while making a pickup, a delivery or working at a job. If a broken down car or work truck is sitting at the curb, getting it moved within the 72 hours keeps it out of impound.",
        "source": {
          "label": "Hayward Traffic Code",
          "url": "https://www.hayward-ca.gov/sites/default/files/documents/Web-TrafficCode.pdf"
        }
      },
      {
        "title": "Express lanes and the downtown loop",
        "body": "The I-880 express lanes through Hayward operate on weekdays from 5 a.m. to 8 p.m. Downtown, traffic moves one way around a loop: north on Foothill Boulevard, south on Mission Boulevard and west on A Street. If you break down on the loop, tell us which of the three streets you are on so the truck comes around the right way the first time.",
        "source": {
          "label": "511.org I-880 Express Lanes",
          "url": "https://511.org/travel/express-lanes/i-880-express-lanes"
        }
      }
    ],
    commonScenarios: [
      "Overheated and stalled cars on I-880",
      "Breakdowns on the Highway 92 approach to the bridge",
      "Box trucks and vans down in the industrial district",
      "Cars that will not start at BART parking lots",
      "Collision tows from Mission Boulevard and Foothill Boulevard",
      "Forklift and equipment moves between yards"
    ],
    responseNote: "Hayward calls are covered from Whipple Road. Response time usually starts at about 15 minutes and can be less when a truck is already working nearby. It runs longer when 880 or the bridge approach is jammed, for calls up in the hills, and for jobs that need a heavy wrecker. You get an estimate from dispatch before you commit, and it is an estimate rather than a promise.",
    faqs: [
      {
        "q": "Can you tow me off the San Mateo Bridge?",
        "a": "On the bridge itself, call 911 if you are in danger or dial 511 for Freeway Assist; Caltrans responds to stalls on the span. Once the vehicle is off the bridge, call us and we will tow it from the drop point to your shop or home."
      },
      {
        "q": "Do you tow from the hills near Cal State East Bay?",
        "a": "Yes. Tell dispatch if the vehicle is on a steep driveway or a narrow street so the driver knows what to expect before arriving."
      },
      {
        "q": "Can you pick up a truck at a warehouse dock in Hayward?",
        "a": "Yes. Give us the business name, the dock or gate, the weight of the truck and whether it is loaded."
      },
      {
        "q": "My car broke down at a Hayward BART lot. What should I tell you?",
        "a": "Which station, Hayward or South Hayward, and roughly where in the lot the car is parked. If it is in a garage, tell us the level."
      },
      {
        "q": "Do you take vehicles from Hayward to other cities?",
        "a": "Yes. We tow from Hayward to shops and homes anywhere in the Bay Area, and farther when needed. Give dispatch the destination for a quote."
      }
    ],
    primaryKeyword: "hayward towing",
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("medium_commercial_truck_recovery"), img("light_accident_recovery")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-leandro", anchorBlurb: "Marina & Davis St" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
      { slug: "oakland", anchorBlurb: "880 & port logistics" },
      { slug: "berkeley", anchorBlurb: "I-80 & campus-adjacent" },
      { slug: "pleasanton", anchorBlurb: "680 & Stoneridge" },
      { slug: "livermore", anchorBlurb: "580 & Altamont wind" },
    ],
    relatedGuides: [
      { slug: "i-880-breakdown-hayward-guide", title: "I-880 breakdown Hayward guide" },
      { slug: "511-freeway-assist-vs-tow-truck-bay-area", title: "511 FSP vs tow truck" },
    ],
    testimonials: [
      { name: "Rosa E.", neighborhood: "Fairview", vehicle: "Toyota RAV4 Hybrid", quote: "Bridge traffic was insane — dispatcher kept updating me without me having to ask." },
      { name: "Vikram S.", neighborhood: "South Hayward", vehicle: "Chevy Silverado", quote: "Work truck, right-sized wrecker. Saved my job site timeline." },
      { name: "Kim L.", neighborhood: "Mission-Garin", vehicle: "Hyundai Ioniq 5", quote: "Flatbed operator was meticulous with ground clearance." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("fremont", "Fremont"),
    heroKicker: "Auto Mall, Warm Springs BART & 680 / 880 split",
    metaTitle: "Fremont Towing | Auto Mall, Tesla Corridor & 880",
    metaDescription:
      "Fremont tow trucks for I-880, I-680, and Auto Mall. Live dispatch, flatbed EV experts, and industrial routing toward Warm Springs / Milpitas.",
    h1: "Fremont Towing for Auto Mall, Warm Springs & the 880 / 680 Crossroads",
    heroSubhead: "Dispatch routes crews who know Pacific Commons traffic, Tesla corridor density, and the climb toward Mission San Jose.",
    neighborhoodIntro:
      "Fremont spans auto retail mega-lots, BART-adjacent apartments, and hillside pockets toward Sunol. We plan for wide arterials and sudden merge pressure near the 880 / 680 interchange.",
    localIntro:
      "A bricked motor at Pacific Commons or a delivery van blocking Warm Springs loading needs operators who speak Fremont’s geography. Heavy Haulers pairs flatbed-first defaults for EV-heavy traffic with medium-duty depth for industrial fleets along Stevenson and Cushing.",
    primaryKeyword: "fremont towing",
    secondaryKeywords: ["tow truck fremont", "fremont auto mall tow", "i-880 fremont", "flatbed fremont"],
    longTailKeywords: ["tesla towing fremont", "warm springs bart tow", "pacific commons towing", "mission san jose tow truck"],
    lsiTerms: ["auto mall", "880", "680", "ev", "flatbed", "dispatch"],
    neighborhoodsServed: ["Centerville", "Niles", "Irvington", "Mission San Jose", "Warm Springs", "North Fremont", "Glenmoor", "Parkmont", "Baylands", "Ardenwood", "Cabrillo", "Weibel"],
    freeways: ["I-880", "I-680", "CA-84", "SR-262"],
    landmarks: ["Pacific Commons / Auto Mall", "Warm Springs / South Fremont BART", "Mission San Jose", "Lake Elizabeth", "Central Park", "Tesla factory area"],
    confidencePoints: [
      { title: "EV-dense corridor fluency", body: "Flatbed-first for Tesla, Lucid, and other EVs common in Fremont traffic." },
      { title: "Auto Mall parking strategy", body: "Wide lots still need cone discipline — we protect pedestrians and storefronts." },
      { title: "880 / 680 merge awareness", body: "We route for time-of-day surge and incident stacking." },
      { title: "Industrial depth", body: "Medium-duty for loaded vans and equipment moves when needed." },
      { title: "Transparent handoff", body: "Dispatch confirms securement plan before loading." },
    ],
    commonScenarios: [
      "Pacific Commons dead battery clusters",
      "880 shoulder stalls near Auto Mall Pkwy",
      "Warm Springs BART kiss-and-ride pickups",
      "Niles canyon tourist traffic assists",
      "Mission Blvd commercial van overheats",
    ],
    faqs: [
      { q: "Do you tow Teslas in Fremont?", a: "Yes — flatbed-first with tow mode guidance." },
      { q: "Can you reach Auto Mall fast?", a: "Live ETA based on Stevenson and Christy St traffic." },
      { q: "What about Warm Springs apartments?", a: "Share garage vs surface and any gate codes allowed." },
      { q: "Do you handle box trucks?", a: "Yes — GVWR questions up front for proper wrecker." },
      { q: "Are you 24/7?", a: "Live dispatch always." },
      { q: "Can you pick up on 680?", a: "Yes — mile marker and direction help us stage safely." },
    ],
    images: { hero: img("light_rivian_ev"), services: [img("light_luxury_flatbed"), img("light_suv_highway"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "milpitas", anchorBlurb: "Great Mall & 880 south" },
      { slug: "hayward", anchorBlurb: "Mission & 92 bridge" },
      { slug: "san-jose", anchorBlurb: "South on 880 to 101/87" },
      { slug: "san-leandro", anchorBlurb: "Marina & Davis St" },
      { slug: "pleasanton", anchorBlurb: "680 Tri-Valley spine" },
      { slug: "oakland", anchorBlurb: "East Bay hub" },
    ],
    relatedGuides: [
      { slug: "fremont-bridge-corridor-breakdown-towing", title: "Fremont bridge corridor towing" },
      { slug: "511-freeway-assist-vs-tow-truck-bay-area", title: "511 FSP vs tow truck" },
    ],
    serviceHighlights: [
      { title: "EV & Tesla corridor flatbed", body: "Protective loading where EV density is highest.", imageId: "light_rivian_ev", featured: true },
      { title: "Auto Mall rapid response", body: "Retail lots, test drives gone wrong, and battery swaps.", imageId: "light_luxury_flatbed" },
      { title: "880 commuter rescue", body: "Shoulder staging with merge safety.", imageId: "light_suv_highway" },
    ],
    localKnowledge: [
      { icon: "Route", title: "680 vs 880", body: "Dispatch picks approach based on incident direction and live maps." },
      { icon: "Building2", title: "Industrial pockets", body: "Stevenson and Cushing have different gate cultures — we ask first." },
      { icon: "Car", title: "EV checks", body: "Tow mode, e-brake, wheel lock — we confirm all three when relevant." },
      { icon: "ShieldCheck", title: "Fleet confidence", body: "Documentation-friendly for corporate motor pools." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "EV-heavy", label: "Flatbed-first zone" },
      { value: "24/7", label: "Live dispatch" },
      { value: "880/680", label: "Interchange aware" },
    ],
    testimonials: [
      { name: "Aaron T.", neighborhood: "Warm Springs", vehicle: "Tesla Model 3", quote: "They beat the ETA I got from two other companies. Flatbed operator was a pro." },
      { name: "Helena M.", neighborhood: "Ardenwood", vehicle: "Honda Pilot", quote: "Transmission failure on 880 — dispatcher stayed calm when I was not." },
      { name: "Devon K.", neighborhood: "Niles", vehicle: "Sprinter van", quote: "Tight historic street — they still got me out without drama." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("berkeley", "Berkeley"),
    heroKicker: "UC campus, Telegraph & I-80 / Ashby corridors",
    metaTitle: "Berkeley Towing | Campus, 80 & Hillside Flatbed",
    metaDescription:
      "Berkeley tow trucks for I-80, Ashby Ave, and hillside streets. Live dispatch, bike-lane-aware staging, and flatbed-first EV & AWD transport.",
    h1: "Berkeley Towing for Campus Streets, Ashby & the Hills",
    heroSubhead: "Dispatch routes crews who respect bike lanes, tight Northside garages, and Tilden-grade approaches.",
    neighborhoodIntro:
      "Berkeley blends student-heavy corridors with steep hillside streets. We plan for Telegraph foot traffic, Glen Canyon grades, and I-80 merge chaos near the Bay Bridge approaches.",
    localIntro:
      "A dead hybrid on Shattuck or a locked AWD on Grizzly Peak needs operators who will not treat your neighborhood like a racetrack. Heavy Haulers emphasizes quiet staging, bike-lane respect, and flatbed-first discipline for the EV-heavy Cal community.",
    primaryKeyword: "berkeley towing",
    secondaryKeywords: ["tow truck berkeley", "uc berkeley tow", "i-80 berkeley", "flatbed berkeley"],
    longTailKeywords: ["telegraph ave towing", "north berkeley tow truck", "claremont hills towing", "ev towing berkeley"],
    lsiTerms: ["uc", "i-80", "bike", "flatbed", "hills", "dispatch"],
    neighborhoodsServed: ["North Berkeley", "South Berkeley", "West Berkeley", "Elmwood", "Claremont", "Northbrae", "Telegraph corridor", "Downtown Berkeley", "UC campus area", "Gilman District", "Ocean View", "Tilden-adjacent hills"],
    freeways: ["I-80", "I-580", "CA-13"],
    landmarks: ["UC Berkeley", "Telegraph Avenue", "Fourth Street shops", "Ashby BART", "Berkeley Marina", "Claremont Hotel area", "Tilden Regional Park approaches"],
    confidencePoints: [
      { title: "Bike & pedestrian respect", body: "We stage to protect bike lanes and busy sidewalks — especially Telegraph and Shattuck." },
      { title: "Hill-grade flatbed discipline", body: "Claremont and Grizzly approaches need controlled winching and low-angle ramps." },
      { title: "EV & hybrid fluency", body: "Flatbed-first for Prius Prime, Tesla, and other campus-heavy EVs." },
      { title: "I-80 merge intelligence", body: "Ashby and University exits behave differently — dispatch routes accordingly." },
      { title: "Transparent scope", body: "You approve the plan before we touch the vehicle." },
    ],
    commonScenarios: [
      "I-80 shoulder stalls near University Ave",
      "Telegraph Ave curb breakdowns",
      "Hillside parking brake failures",
      "Marina lot flat tires",
      "Campus-adjacent garage extractions",
    ],
    faqs: [
      { q: "Can you tow near UC Berkeley?", a: "Yes — follow campus traffic rules and share the nearest legal staging spot." },
      { q: "Do you handle hybrids and EVs?", a: "Flatbed-first is our default for most EV/AWD cases." },
      { q: "What about steep hills?", a: "Tell us if brakes smell hot or if the car rolled — we may add chocks and winch assist." },
      { q: "Do you pick up on I-80?", a: "Yes — mile marker and direction help CHP coordination." },
      { q: "Are you available nights?", a: "24/7 live dispatch." },
      { q: "Can you navigate narrow Northside streets?", a: "We may use spotters — describe parked-car density when you call." },
    ],
    images: { hero: img("light_hillside_recovery"), services: [img("light_rivian_ev"), img("light_suv_tree_lined"), img("light_luxury_flatbed")], finalCta: img("light_suv_highway") },
    relatedCities: [
      { slug: "oakland", anchorBlurb: "880 & Jack London" },
      { slug: "hayward", anchorBlurb: "Mission & San Mateo Bridge" },
      { slug: "san-leandro", anchorBlurb: "Marina & 880" },
      { slug: "san-francisco", anchorBlurb: "Bay Bridge toward SF" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
      { slug: "pleasanton", anchorBlurb: "680 & Stoneridge" },
    ],
    serviceHighlights: [
      { title: "Hillside recovery", body: "Grizzly / Claremont grades with chock and winch discipline.", imageId: "light_hillside_recovery", featured: true },
      { title: "Campus-area EV flatbed", body: "Student EV density handled with patience.", imageId: "light_rivian_ev" },
      { title: "I-80 rapid response", body: "Shoulder staging with merge safety.", imageId: "light_suv_highway" },
    ],
    localKnowledge: [
      { icon: "MapPin", title: "Staging ethics", body: "We avoid blocking bus stops and bike corrals — dispatch guides you to the pocket." },
      { icon: "Route", title: "80 vs surface", body: "Sometimes surface streets beat the freeway — we choose legally and quickly." },
      { icon: "Car", title: "Hybrid quirks", body: "We ask about 12V vs traction battery symptoms for Toyota hybrids." },
      { icon: "ShieldCheck", title: "Trust", body: "Live dispatchers and clear updates on every call." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Campus-smart", label: "Bike-lane aware" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Flatbed", label: "EV standard" },
    ],
    testimonials: [
      { name: "Noah P.", neighborhood: "Elmwood", vehicle: "Prius Prime", quote: "They knew the hybrid tow quirks without me explaining. That is rare." },
      { name: "Yuki A.", neighborhood: "Northbrae", vehicle: "VW ID.4", quote: "Quiet neighborhood — low idle, no horn. Respectful." },
      { name: "Samira D.", neighborhood: "Telegraph", vehicle: "Honda Civic", quote: "Bike lane was packed — they still found a safe load zone." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("san-leandro", "San Leandro"),
    heroKicker: "Dispatched from our yard on Washington Avenue",
    metaTitle: "San Leandro Towing | 24/7 Cars and Trucks | Heavy Haulers",
    metaDescription: "24/7 towing in San Leandro from the Heavy Haulers yard on Washington Avenue. Flatbeds for cars and EVs, medium and heavy duty wreckers for work trucks and semis.",
    h1: "San Leandro Towing, Based on Washington Avenue",
    heroSubhead: "Flatbeds for cars and EVs and wreckers for work trucks, sent from inside San Leandro at any hour.",
    localIntro: "Our San Leandro yard is at 14305 Washington Avenue, between I-880 and East 14th Street. From there Heavy Haulers tows for residents, body shops, dealerships and the many warehouses and manufacturers on the west side of the city. San Leandro sits between I-880 and I-580, and the two freeways have very different rules for trucks, which matters when a commercial vehicle has to be towed. Whatever you drive, the dispatcher will ask a few questions and send the truck suited to it.",
    neighborhoodIntro: "We tow everywhere in San Leandro, from the hills east of 580 to the shoreline, including downtown, the Bayfair area, Washington Manor and the industrial streets around Davis Street and Marina Boulevard. We also pick up on I-880, I-580 and I-238 where they pass the city.",
    confidencePoints: [
      {
        "title": "In town, not across the bay",
        "body": "Trucks are parked on Washington Avenue, a few blocks from 880, so most San Leandro addresses are a short drive away."
      },
      {
        "title": "Know the truck rules",
        "body": "Heavy trucks are banned from I-580 here. We plan heavy tows on 880 and 238 from the start so the job is legal."
      },
      {
        "title": "Equipment for industry",
        "body": "Medium and heavy duty wreckers and trailers are part of the fleet for the plants and warehouses that make up much of the city's west side."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty and flatbed towing",
        "body": "Cars, SUVs and pickups from driveways, apartment lots, Bayfair and the two BART stations, delivered to the shop or address you choose.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "EV towing",
        "body": "Electric vehicles are carried on a flatbed. Tell us the make and whether the car can be put in neutral or tow mode.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Step vans, utility trucks and box trucks that work the industrial streets off Davis Street and Marina Boulevard.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers and other heavy trucks on I-880 and I-238 and at warehouse yards, loaded or empty.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts, compressors, generators and construction machines moved between San Leandro facilities and job sites.",
        "imageId": "medium_industrial_pump"
      }
    ],
    commercialIntro: "For carriers and fleet managers the key fact in San Leandro is the I-580 truck ban: trucks over 9,000 pounds are not allowed on 580 from Foothill Boulevard in San Leandro to Grand Avenue in Oakland. Freight moves on I-880 and I-238 instead, and inside the city through trucks have to stay on the designated truck routes, which include Davis Street, Merced Street and Teagarden Street. When one of your trucks is down, give us its weight and location and we will route the tow the same way.",
    localGuide: [
      {
        "title": "Freeway breakdowns near San Leandro",
        "body": "The Freeway Service Patrol covers I-880, I-580 and I-238 around San Leandro on weekdays from 5:30 a.m. to 7:30 p.m. Dial 511 and say \"Freeway Assist\". It is free for small fixes such as a flat or a jump start. If the car still will not go, the patrol tows it only to an approved drop spot off the freeway, not to a shop or your home. Outside those hours, or to get the vehicle to a repair shop, you need a tow company.",
        "source": {
          "label": "511.org Freeway Assist",
          "url": "https://511.org/511phone/assist"
        }
      },
      {
        "title": "If San Leandro Police towed your vehicle",
        "body": "The registered owner has to get a release from the San Leandro Police Department at 901 E. 14th Street before the tow yard will give the vehicle back. Bring current registration and a valid driver's license, or come with someone who has one. Fees differ depending on the type of impound, so ask the department which applies to you. You can also request a hearing on the tow within 10 days of the date on the notice.",
        "source": {
          "label": "City of San Leandro, Towed Vehicles",
          "url": "https://www.sanleandro.org/383/Towed-Vehicles"
        }
      },
      {
        "title": "Cars left on the street",
        "body": "San Leandro limits street parking to 72 hours in one spot under municipal code section 6-1-820. After a report, the city checks back and can tow a vehicle that has not moved. A car that will not start is better off in your driveway or at a shop than at the curb, and moving it early is simpler than recovering it from impound.",
        "source": {
          "label": "City of San Leandro, Abandoned Vehicles",
          "url": "https://www.sanleandro.org/371/Abandoned-Vehicles"
        }
      },
      {
        "title": "No heavy trucks on I-580",
        "body": "Caltrans prohibits trucks over 9,000 pounds on I-580 between Foothill Boulevard in San Leandro and Grand Avenue in Oakland, a stretch of 8.7 miles. Buses are exempt. I-238 and I-880 are the truck route around it. If you are driving a rental box truck, check its weight rating before you take 580.",
        "source": {
          "label": "Caltrans truck restrictions, Route 580",
          "url": "https://dot.ca.gov/programs/traffic-operations/legal-truck-access/restrict-route-580"
        }
      }
    ],
    commonScenarios: [
      "Stalls and flat tires on I-880",
      "Work vans that will not start at warehouse yards",
      "Collision tows from East 14th Street",
      "Dead batteries at Bayfair and the BART stations",
      "Rental and delivery box trucks that break down in town",
      "Forklift and machinery moves between plants"
    ],
    responseNote: "Because the yard is on Washington Avenue, many San Leandro calls are close by. Response time usually starts at about 15 minutes and can be shorter when a driver is already in the area. Rush hour on 880, calls in the hills east of 580 and heavy duty jobs take longer. Dispatch tells you what to expect when you call; treat it as an estimate, not a guarantee.",
    faqs: [
      {
        "q": "Can a tow truck take my box truck on I-580 through San Leandro?",
        "a": "Not if the combined weight is over the limit. Trucks over 9,000 pounds are banned from 580 between San Leandro and Oakland, so we tow heavy vehicles on 880 and 238."
      },
      {
        "q": "Do you tow to and from Oakland Airport?",
        "a": "Yes. The airport is just north of San Leandro off I-880 at 98th Avenue. Tell dispatch which lot or terminal curb the vehicle is at."
      },
      {
        "q": "Can you pick up at a warehouse on Davis Street or Marina Boulevard?",
        "a": "Yes. Give us the business name, the gate to use and whether the vehicle is at a dock, in a yard or on the street."
      },
      {
        "q": "My car was towed by San Leandro Police. Can you bring it home?",
        "a": "After you have the release from the police department and have settled with the storage yard, yes. We can tow the car home or to a shop if it cannot be driven."
      },
      {
        "q": "Do you work nights and weekends in San Leandro?",
        "a": "Yes. The San Leandro line is answered by a dispatcher 24 hours a day, every day of the year."
      }
    ],
    primaryKeyword: "san leandro towing",
    images: { hero: img("medium_commercial_truck_recovery"), services: [img("light_suv_highway"), img("light_rivian_ev"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "hayward", anchorBlurb: "Mission & 92 bridge" },
      { slug: "oakland", anchorBlurb: "Coliseum & 880 north" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
      { slug: "berkeley", anchorBlurb: "I-80 & Ashby" },
      { slug: "pleasanton", anchorBlurb: "680 & Hacienda" },
      { slug: "richmond", anchorBlurb: "I-80 toward Carquinez" },
    ],
    testimonials: [
      { name: "Jorge M.", neighborhood: "Davis West", vehicle: "Isuzu NPR", quote: "Right truck, right straps. Yard manager was impressed." },
      { name: "Alison R.", neighborhood: "Bay-O-Vista", vehicle: "Subaru Forester", quote: "Flatbed showed up fast — 880 was a parking lot and they still navigated." },
      { name: "Peter W.", neighborhood: "Marina Faire", vehicle: "Ford F-250", quote: "Salt air killed the starter — crew was professional in tough wind." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("pleasanton", "Pleasanton"),
    heroKicker: "680 corridor, Stoneridge & Hacienda business parks",
    metaTitle: "Pleasanton Towing | 680, Stoneridge & Business Parks",
    metaDescription:
      "Pleasanton tow trucks for I-680, I-580, and Stoneridge Mall. Live dispatch, flatbed EV moves, and fleet routing toward Dublin / Livermore.",
    h1: "Pleasanton Towing Along the I-680 Commuter Spine & Stoneridge",
    heroSubhead: "From Hacienda business parks to downtown Main Street, dispatch routes Tri-Valley-aware crews.",
    neighborhoodIntro:
      "Pleasanton is a Tri-Valley hub for retail, offices, and 680 commuters. We plan for Stoneridge lot congestion, Hacienda loop roads, and weekend winery traffic toward Livermore.",
    localIntro:
      "Dead battery at Stoneridge or a fleet van at Hacienda needs operators who understand 680 surge patterns. Heavy Haulers sets honest ETAs when Dublin Grade backs up and keeps flatbed-first discipline for EV-heavy office parks.",
    primaryKeyword: "pleasanton towing",
    secondaryKeywords: ["tow truck pleasanton", "i-680 pleasanton", "stoneridge towing", "flatbed pleasanton"],
    longTailKeywords: ["hacienda business park tow", "dublin grade towing", "main street pleasanton tow", "ev towing pleasanton"],
    lsiTerms: ["680", "stoneridge", "tri-valley", "flatbed", "dispatch", "fleet"],
    neighborhoodsServed: ["Downtown Pleasanton", "Kottinger Ranch", "Birdland", "Valley Trails", "Pleasanton Meadows", "Ruby Hill", "Hacienda", "Foothill", "Bridle Creek", "Stoneridge area"],
    freeways: ["I-680", "I-580", "CA-84"],
    landmarks: ["Stoneridge Shopping Center", "Pleasanton Ridge", "Alameda County Fairgrounds", "Main Street", "Hacienda Business Park", "Shadow Cliffs"],
    confidencePoints: [
      { title: "680 surge honesty", body: "When Dublin Grade stacks, we reset ETAs with context — not silence." },
      { title: "Business park fluency", body: "We ask for building letter, dock, and guard instructions." },
      { title: "Flatbed-first for office EVs", body: "Tesla and hybrid commuters get protective loading." },
      { title: "Weekend event awareness", body: "Fairgrounds traffic shifts patterns — dispatch adapts." },
      { title: "Live dispatcher continuity", body: "One owner for your call." },
    ],
    commonScenarios: [
      "680 overheating near Sunol Blvd",
      "Stoneridge lot no-starts",
      "Hacienda loop fleet van towing",
      "Main Street parade-day detours",
      "EV flatbed from office chargers",
    ],
    faqs: [
      { q: "How fast near Stoneridge?", a: "Live ETA based on mall traffic and 680 flow." },
      { q: "Do you tow EVs?", a: "Flatbed-first standard." },
      { q: "Can you reach Hacienda?", a: "Yes — guard gate instructions help." },
      { q: "What about 680 at rush?", a: "We quote realistic windows and update if Dublin Grade changes the math." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "Do you handle commercial vans?", a: "Yes — GVWR questions first." },
    ],
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "livermore", anchorBlurb: "Wineries & Altamont Pass wind" },
      { slug: "fremont", anchorBlurb: "880 south toward Auto Mall" },
      { slug: "hayward", anchorBlurb: "Mission & 92" },
      { slug: "oakland", anchorBlurb: "East Bay hub" },
      { slug: "san-jose", anchorBlurb: "South on 680 to 101" },
      { slug: "concord", anchorBlurb: "680 north toward Contra Costa" },
    ],
    serviceHighlights: [
      { title: "680 commuter rescue", body: "Dublin Grade and Sunol merge awareness.", imageId: "light_suv_highway", featured: true },
      { title: "Stoneridge retail flatbed", body: "Tight lot discipline with pedestrian safety.", imageId: "light_luxury_flatbed" },
      { title: "Office park EV", body: "Flatbed-first for commuter EVs.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Route", title: "680 vs 580", body: "We pick approach based on incident side and live traffic." },
      { icon: "Clock", title: "Fair traffic", body: "Fairgrounds events change Main St — we plan detours." },
      { icon: "Car", title: "Tri-Valley EV mix", body: "High Tesla density — flatbed default unless cleared." },
      { icon: "ShieldCheck", title: "Trust", body: "Fleet documentation friendly." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "680", label: "Commuter spine fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Flatbed", label: "EV standard" },
    ],
    testimonials: [
      { name: "Cynthia B.", neighborhood: "Kottinger Ranch", vehicle: "Tesla Model S", quote: "Dublin Grade was a parking lot — dispatcher still beat the window they gave me." },
      { name: "Raj P.", neighborhood: "Hacienda", vehicle: "Mercedes Sprinter", quote: "Guard gate + dock number — crew checked in smooth. Fleet approved." },
      { name: "Melissa H.", neighborhood: "Birdland", vehicle: "Honda CR-V", quote: "Kind, fast, professional. Exactly what you want when kids are in the car." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("livermore", "Livermore"),
    heroKicker: "Altamont Pass wind, 580 & wine country traffic",
    metaTitle: "Livermore Towing | 580, Wind & Tri-Valley Fleet",
    metaDescription:
      "Livermore tow trucks for I-580, Vasco Rd, and wine country weekends. Live dispatch, wind-aware flatbeds, and medium-duty for industrial routes.",
    h1: "Livermore Towing for 580, Altamont Wind & Tri-Valley Weekends",
    heroSubhead: "From South Livermore warehouses to downtown wine strolls, dispatch routes crews who respect crosswind push and rural merges.",
    neighborhoodIntro:
      "Livermore bridges Altamont commuters with vineyard tourism. We plan for Vasco Rd truck traffic, 580 crosswinds, and tight winery parking.",
    localIntro:
      "A high-profile RV sway event on 580 or a dead battery at a winery lot needs crews who understand Livermore’s mix of industrial speed and leisure traffic. Heavy Haulers adds wind checks and flatbed strap patterns suited to gusty conditions.",
    primaryKeyword: "livermore towing",
    secondaryKeywords: ["tow truck livermore", "i-580 livermore", "altamont pass tow", "vasco rd towing"],
    longTailKeywords: ["wine country towing livermore", "south livermore industrial tow", "ev towing livermore", "weekend 580 tow truck"],
    lsiTerms: ["580", "wind", "vasco", "wine", "flatbed", "dispatch"],
    neighborhoodsServed: ["Downtown Livermore", "South Livermore", "Springtown", "Jensen", "Mendenhall Springs", "Cottonwood", "Summerset", "Vineyard", "Altamont Creek", "Robertson Park area"],
    freeways: ["I-580", "I-680", "CA-84"],
    landmarks: ["Livermore Valley Wine Country", "Altamont Pass Wind Farm", "San Francisco Premium Outlets", "Campo di Bocce", "Lawrence Livermore Lab approaches", "Shadow Cliffs"],
    confidencePoints: [
      { title: "Wind-aware securement", body: "Altamont gusts get extra strap checks and lower speeds." },
      { title: "580 merge discipline", body: "Truck-heavy lanes need patient staging — we bring cones." },
      { title: "Winery lot etiquette", body: "We protect gravel drives and tourist foot traffic." },
      { title: "Industrial GVWR depth", body: "South Livermore warehouses get medium-duty when needed." },
      { title: "Honest ETAs", body: "Weekend wine traffic shifts windows — we tell you why." },
    ],
    commonScenarios: [
      "580 crosswind sway assists",
      "Vasco Rd truck overheats",
      "Outlet mall parking lot jump failures",
      "Winery lot AWD flatbeds",
      "South Livermore fleet van tows",
    ],
    faqs: [
      { q: "Do you tow on Altamont Pass?", a: "Yes — mention wind conditions and if high-profile vehicle." },
      { q: "Can you pick up at wineries?", a: "Yes — narrow drives may need flatbed and spotters." },
      { q: "Are you 24/7?", a: "Live dispatch always." },
      { q: "Do you handle RVs?", a: "Describe length/height — we route appropriate equipment." },
      { q: "What about 580 at night?", a: "Truck-heavy — we stage with full reflective kit." },
      { q: "EV towing?", a: "Flatbed-first standard." },
    ],
    images: { hero: img("light_suv_mountain"), services: [img("light_suv_highway"), img("light_rivian_ev"), img("medium_commercial_truck_recovery")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "pleasanton", anchorBlurb: "680 & Stoneridge" },
      { slug: "hayward", anchorBlurb: "880 toward the Bay" },
      { slug: "fremont", anchorBlurb: "Auto Mall & 880" },
      { slug: "oakland", anchorBlurb: "Port & 880" },
      { slug: "stockton", anchorBlurb: "Central Valley connector" },
      { slug: "antioch", anchorBlurb: "CA-4 east corridor" },
    ],
    serviceHighlights: [
      { title: "Wind + 580 recovery", body: "Crosswind-aware flatbed securement on exposed segments.", imageId: "light_suv_mountain", featured: true },
      { title: "Winery & outlet lots", body: "Tight turns and tourist traffic patience.", imageId: "light_suv_highway" },
      { title: "EV weekend traffic", body: "Flatbed-first for wine-country EVs.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "MountainSnow", title: "Altamont wind", body: "We double-check straps after the first mile when gusts spike." },
      { icon: "Route", title: "580 truck lanes", body: "We respect truck merge timing — safety over speed." },
      { icon: "Car", title: "RV + EV mix", body: "Height and length questions first." },
      { icon: "ShieldCheck", title: "Trust", body: "DOT-compliant operators." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Wind-smart", label: "Altamont aware" },
      { value: "24/7", label: "Live dispatch" },
      { value: "580", label: "Truck-lane fluency" },
    ],
    testimonials: [
      { name: "Greg F.", neighborhood: "South Livermore", vehicle: "Freightliner M2", quote: "Wind was howling — they still made the load look routine." },
      { name: "Laura S.", neighborhood: "Downtown", vehicle: "VW ID.4", quote: "Winery weekend chaos — flatbed operator was patient with tourists on foot." },
      { name: "Ian C.", neighborhood: "Springtown", vehicle: "RAM 2500", quote: "Honest ETA when 580 was a mess. That earns loyalty." },
    ],
    signatureColor: "blue",
  },
];
