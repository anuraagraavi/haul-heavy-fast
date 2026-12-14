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

export const southBayCityLocations: LocationData[] = [
  {
    ...baseCity("san-jose", "San Jose"),
    heroKicker: "Dispatched from our yard on North Sunset Avenue",
    metaTitle: "San Jose Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, work trucks and semis in San Jose around the clock from our yard on North Sunset Avenue. Call for a quote and a real time estimate.",
    h1: "Towing in San Jose, Day or Night",
    heroSubhead: "Cars, EVs, work trucks and big rigs, towed anywhere in San Jose by a crew that is based in the city.",
    localIntro: "Heavy Haulers keeps trucks at 50 N Sunset Avenue in East San Jose, a short drive from where 101, 680 and 280 meet. From there we tow for drivers, repair shops, dealerships and fleets across the city, from Alviso down to Almaden Valley. When you call, a dispatcher asks where the vehicle is, what it is and where it needs to go, then sends the truck that fits the job: a flatbed for most cars and for EVs, a medium duty wrecker for vans and box trucks, a heavy wrecker for buses and semis.",
    neighborhoodIntro: "We cover all of San Jose, including downtown, Willow Glen, the Rose Garden, Berryessa, Evergreen, North San Jose and Almaden Valley, and the freeway shoulders in between. San Jose is a big city, and a tow from the south end to a shop in the north end can run 15 miles, so give dispatch both addresses and the quote will cover the whole trip.",
    confidencePoints: [
      {
        "title": "A yard inside the city",
        "body": "Our trucks start from North Sunset Avenue, not from another county. That keeps the drive short for calls in East San Jose, downtown and along 101."
      },
      {
        "title": "The right truck the first time",
        "body": "Dispatch asks about drivetrain, ground clearance and weight before anyone rolls, so a lowered car or a loaded work van is not left waiting for a second truck."
      },
      {
        "title": "A person answers",
        "body": "The San Jose line reaches live dispatch at any hour, weekends and holidays included."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Teslas, Rivians and other electric cars ride on a flatbed with all four wheels off the ground. If the 12 volt battery is dead and the car will not go into tow mode, say so on the call and the driver will come prepared to move it.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Sedans, SUVs and pickups from a driveway in Willow Glen, a parking structure downtown or the shoulder of Highway 87, delivered to the shop, dealer or address you choose.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Medium duty towing",
        "body": "Utility trucks, cargo vans, box trucks and shuttle buses, the kind of vehicles that work the warehouses and office campuses of North San Jose.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers, buses and motorhomes on 101, 880 and 680, including loaded trucks and vehicles that have left the roadway.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Excavators, loaders, forklifts and other machinery moved by lowboy between job sites, yards and rental companies around the South Bay.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Fleet managers and owner operators call us when a truck goes down in San Jose. Tell dispatch the gross weight, what the truck is carrying and whether it can still roll, and we send a wrecker sized for it. Keep the Highway 85 weight limit in mind when you plan where the truck is going next; the details are in the local notes above.",
    localGuide: [
      {
        "title": "Broken down on a San Jose freeway",
        "body": "The Freeway Service Patrol covers stretches of 101, 280, 680, 880, 17, 85, 87 and 237 around San Jose on weekdays from 5:30 a.m. to 7:30 p.m. Dial 511 and say \"Freeway Assist\". The service is free and can change a tire, jump a battery or add a gallon of fuel. If that does not get you moving, it tows you only as far as a safe spot off the freeway chosen by CHP, not to your shop or your home. From that drop point, we can take the vehicle the rest of the way.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      },
      {
        "title": "If San Jose Police had your car towed",
        "body": "For most San Jose Police impounds you need a release from the SJPD Auto Desk at 201 W. Mission Street before the storage yard will hand the vehicle over. Call (408) 277-4263 first with your plate, VIN or case number. You must be the registered or legal owner and the registration has to be current. State law also lets you ask for a hearing on the tow within 10 days of the date on the notice. Once the car is released, we can tow it from the yard if it cannot be driven.",
        "source": {
          "label": "San Jose Police Department",
          "url": "https://www.sjpd.org/i-want-to/contact-us/recover-towed-vehicle"
        }
      },
      {
        "title": "Street parking rules that lead to tows",
        "body": "A vehicle stored on a San Jose street for more than 72 hours can be cited and removed under city code section 11.36.220. Street sweeping signs apply for the full posted hours, even after the sweeper has gone by, and cars in posted tow zones are towed. If a car that does not run is sitting at the curb, having it moved to a driveway or a shop before the 72 hours are up avoids an impound.",
        "source": {
          "label": "City of San Jose parking regulations",
          "url": "https://www.sanjoseca.gov/your-government/departments-offices/transportation/parking/parking-compliance/parking-regulations"
        }
      },
      {
        "title": "Trucks are restricted on Highway 85",
        "body": "Trucks over 9,000 pounds gross weight are not allowed on Highway 85 between US 101 in south San Jose and I-280 in Cupertino, with limited exceptions. Heavy vehicles use 101, 280 or 17 instead. The same limit shapes the route when a heavy truck has to be towed across the South Bay.",
        "source": {
          "label": "Caltrans truck restrictions, Route 85",
          "url": "https://dot.ca.gov/programs/traffic-operations/legal-truck-access/restrict-route-85"
        }
      },
      {
        "title": "Downtown garages and the airport",
        "body": "Some downtown garages are too low for a standard tow truck. The Market and San Pedro Square Garage, for example, posts a clearance of 6 feet 3 inches. Give us the garage name and level so we can plan how to bring the car out. At Mineta San Jose Airport, vehicles left blocking drive lanes can be towed by the airport, so call as soon as a car will not start at the curb.",
        "source": {
          "label": "ParkSJ garage information",
          "url": "https://parksj.org/market-san-pedro-square-garage/"
        }
      }
    ],
    commonScenarios: [
      "Stalls on Highway 87 and US 101",
      "Electric cars with a dead 12 volt battery at home",
      "Cars that will not start at the airport",
      "Collision tows to body shops",
      "Delivery vans and box trucks down in North San Jose",
      "Vehicles stuck in downtown parking garages"
    ],
    responseNote: "Our San Jose trucks leave from North Sunset Avenue. Response time usually starts at about 15 minutes and can be shorter when a truck is already near you. Calls from the far ends of the city, such as Almaden Valley or Alviso, and jobs that need a heavy wrecker or a lowboy take longer. Dispatch gives you a real estimate on the phone before you agree to anything, and it is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "Can you tow my car from San Jose airport?",
        "a": "Yes. Tell us the terminal and whether the car is at the curb, in a garage or in an economy lot. Airport garages have height limits, so give dispatch the level and we will plan how to bring the car out."
      },
      {
        "q": "Where in San Jose will you take my vehicle?",
        "a": "Wherever you choose: a repair shop, a dealership, a body shop or your home, in San Jose or elsewhere in the Bay Area. If you have not picked a shop yet, we can take the car home first."
      },
      {
        "q": "My electric car is completely dead. Can you still move it?",
        "a": "Yes. EVs go on a flatbed. Tell dispatch the make and whether the car will shift into neutral or tow mode, because that decides what the driver brings."
      },
      {
        "q": "Do you tow box trucks and semis in San Jose?",
        "a": "Yes, with medium and heavy duty wreckers. Have the gross weight and load ready when you call. Trucks over 9,000 pounds cannot use Highway 85 between 101 and 280, so we route around it."
      },
      {
        "q": "San Jose Police impounded my car. Can you get it out for me?",
        "a": "No one but the registered or legal owner can get the release, and that goes through the SJPD Auto Desk. After the car is released we can tow it from the storage yard if it does not run."
      },
      {
        "q": "Is anyone working in San Jose in the middle of the night?",
        "a": "Yes. Dispatch is live 24 hours a day and trucks run from the San Jose yard overnight."
      }
    ],
    primaryKeyword: "san jose towing",
    images: { hero: img("light_rivian_ev"), services: [img("light_luxury_flatbed"), img("light_suv_highway"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "santa-clara", anchorBlurb: "Levi's & central expressway" },
      { slug: "sunnyvale", anchorBlurb: "Lawrence & 101" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880" },
      { slug: "cupertino", anchorBlurb: "Apple campus & 280" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & 101" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
    ],
    relatedGuides: [
      { slug: "sjc-towed-vehicle-release-form", title: "SJC towed vehicle release form" },
      { slug: "ca-87-breakdown-san-jose-guide", title: "CA-87 breakdown guide" },
      { slug: "san-jose-tow-hearing-request", title: "San Jose tow hearing request" },
      { slug: "sjc-cell-phone-lot-towing-rules", title: "SJC cell phone lot rules" },
    ],
    testimonials: [
      { name: "Michelle T.", neighborhood: "Willow Glen", vehicle: "Tesla Model Y", quote: "Bricked 12V at home — they talked me through tow mode calmly on the phone." },
      { name: "Harish N.", neighborhood: "North San Jose", vehicle: "Isuzu NPR", quote: "Fleet van at a logistics gate — right wrecker, right paperwork." },
      { name: "Olivia R.", neighborhood: "Downtown", vehicle: "BMW i4", quote: "Garage clearance nightmare — they measured twice and loaded once." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("sunnyvale", "Sunnyvale"),
    heroKicker: "Lawrence Expressway, Moffett & 101 spine",
    metaTitle: "Sunnyvale Towing | 101, Lawrence & EV Flatbed",
    metaDescription:
      "Sunnyvale tow trucks for US-101, Lawrence Expy, and Moffett-adjacent industry. Live dispatch, flatbed-first EV moves, and campus-aware routing.",
    h1: "Sunnyvale Towing Along Lawrence, 101 & the Moffett Corridor",
    heroSubhead: "From Murphy Ave startups to El Camino retail, dispatch routes crews who understand expressway merges and bike-lane-heavy downtown.",
    neighborhoodIntro:
      "Sunnyvale blends suburban arterials with intense 101 commuting. We plan for Lawrence expressway merges, Moffett-adjacent industrial pockets, and EV-heavy office parks.",
    localIntro:
      "Dead battery at a Lawrence office park or a flatbed request from a downtown apartment needs operators who respect Sunnyvale’s bike-forward streets. Heavy Haulers keeps radios calm and flatbed ramps slow near crosswalks.",
    primaryKeyword: "sunnyvale towing",
    secondaryKeywords: ["tow truck sunnyvale", "lawrence expy towing", "us-101 sunnyvale", "flatbed sunnyvale"],
    longTailKeywords: ["moffett field area tow", "murphy ave towing", "ev towing sunnyvale", "downtown sunnyvale tow truck"],
    lsiTerms: ["lawrence", "101", "moffett", "ev", "flatbed", "dispatch"],
    neighborhoodsServed: ["Downtown Sunnyvale", "Ponderosa", "Cherry Orchard", "Sunnyarts", "Birdland", "West Valley", "Lakewood", "Fairbrae", "Heritage District", "El Camino corridor"],
    freeways: ["US-101", "CA-85", "CA-237"],
    landmarks: ["Historic Murphy Avenue", "Sunnyvale Caltrain", "Moffett Federal Airfield area", "Apple Park vicinity", "Lawrence Expressway", "Washington Park"],
    confidencePoints: [
      { title: "Lawrence merge fluency", body: "Expressway-style merges need cone discipline and patient staging." },
      { title: "EV office-park density", body: "Flatbed-first for commuter EVs and campus shuttles." },
      { title: "101 commuter expertise", body: "We quote ETAs with realistic 101 surge context." },
      { title: "Downtown bike respect", body: "Murphy Ave and crosswalk-heavy blocks get careful staging." },
      { title: "Transparent scope", body: "Dispatch confirms plan before hookup." },
    ],
    commonScenarios: [
      "101 shoulder stalls near Mathilda Ave",
      "Lawrence Expy overheating",
      "Downtown Sunnyvale curb breakdowns",
      "Moffett-adjacent industrial van tows",
      "EV flatbed from office chargers",
    ],
    faqs: [
      { q: "How fast on Lawrence?", a: "Live ETA based on expressway flow and nearest unit." },
      { q: "Do you tow EVs?", a: "Flatbed-first standard." },
      { q: "Can you pick up downtown?", a: "Yes — bike lane and crosswalk awareness included." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "What about 237 toward the Bay?", a: "Yes — describe direction and nearest exit." },
      { q: "Commercial vans?", a: "GVWR questions up front." },
    ],
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "mountain-view", anchorBlurb: "Shoreline & Castro St" },
      { slug: "santa-clara", anchorBlurb: "Central Expressway & Levi's" },
      { slug: "san-jose", anchorBlurb: "Downtown & SJC" },
      { slug: "cupertino", anchorBlurb: "Stevens Creek & 280" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880" },
      { slug: "palo-alto", anchorBlurb: "Sand Hill & Stanford" },
    ],
    serviceHighlights: [
      { title: "101 / Lawrence commuter rescue", body: "Merge heat and shoulder-less segments handled safely.", imageId: "light_suv_highway", featured: true },
      { title: "EV flatbed office parks", body: "Flatbed-first for Silicon Valley commuter EVs.", imageId: "light_rivian_ev" },
      { title: "Downtown careful loading", body: "Murphy Ave and Heritage District patience.", imageId: "light_luxury_flatbed" },
    ],
    localKnowledge: [
      { icon: "Route", title: "237 vs 101", body: "We pick approach based on Shoreline events and live maps." },
      { icon: "Car", title: "EV mix", body: "High Tesla density — flatbed default unless cleared." },
      { icon: "MapPin", title: "Staging", body: "We avoid blocking Caltrain kiss-and-ride pockets." },
      { icon: "ShieldCheck", title: "Trust", body: "Photo-ready securement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "101/Lawrence", label: "Merge fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Flatbed", label: "EV standard" },
    ],
    testimonials: [
      { name: "Kevin L.", neighborhood: "Ponderosa", vehicle: "Tesla Model 3", quote: "101 was a zoo — they still arrived inside the window." },
      { name: "Amanda S.", neighborhood: "Heritage District", vehicle: "Audi Q5", quote: "Dinner crowd on Murphy — zero drama, professional staging." },
      { name: "Ravi K.", neighborhood: "West Valley", vehicle: "Mercedes Sprinter", quote: "Fleet van, medium-duty truck showed up. Saved our SLA." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("mountain-view", "Mountain View"),
    heroKicker: "Shoreline, Castro St & 101 / 85 mesh",
    metaTitle: "Mountain View Towing | Shoreline, 101 & EV Flatbed",
    metaDescription:
      "Mountain View tow trucks for US-101, CA-85, and Shoreline Blvd. Live dispatch, flatbed-first EV transport, and campus-adjacent pickups.",
    h1: "Mountain View Towing from Shoreline to Castro Street & 101",
    heroSubhead: "Dispatch routes crews who know Shoreline Amphitheatre traffic, EV-dense Shoreline Blvd offices, and Castro St weekend crowds.",
    neighborhoodIntro:
      "Mountain View mixes tech-campus arterials with walkable downtown. We plan for Shoreline events, EV-heavy office loops, and 101 shoulder pressure near Moffett.",
    localIntro:
      "A dead Rivian near Googleplex loop roads or a flat tire at Shoreline Amphitheatre needs crews who understand event detours and bike-lane-first downtown. Heavy Haulers dispatches with flatbed-first discipline and honest ETAs when 101 locks.",
    primaryKeyword: "mountain view towing",
    secondaryKeywords: ["tow truck mountain view", "shoreline blvd towing", "us-101 mountain view", "flatbed mountain view"],
    longTailKeywords: ["google campus area tow", "castro st towing", "ev towing mountain view", "shoreline amphitheatre tow truck"],
    lsiTerms: ["shoreline", "101", "castro", "ev", "flatbed", "dispatch"],
    neighborhoodsServed: ["Old Mountain View", "Monta Loma", "Whisman Station", "Sylvan Park", "Blossom Valley", "Gemello", "Wagon Wheel", "Shoreline North", "Stierlin Estates", "Downtown Castro corridor"],
    freeways: ["US-101", "CA-85", "CA-237"],
    landmarks: ["Castro Street", "Shoreline Amphitheatre", "Computer History Museum", "NASA Ames vicinity", "Shoreline Lake", "San Antonio Center"],
    confidencePoints: [
      { title: "Shoreline event awareness", body: "Concerts and festivals change traffic — we reset ETAs with context." },
      { title: "EV-campus corridor fluency", body: "Flatbed-first for dense EV office traffic." },
      { title: "Castro weekend respect", body: "Outdoor dining and foot traffic get patient staging." },
      { title: "101 shoulder expertise", body: "CHP-aware merge safety near Moffett exits." },
      { title: "Live dispatcher continuity", body: "No ghost trucks." },
    ],
    commonScenarios: [
      "101 incidents near San Antonio Rd",
      "Shoreline Blvd office lot EV flatbeds",
      "Castro St curb breakdowns",
      "Amphitheatre post-event gridlock assists",
      "CA-85 merge overheating",
    ],
    faqs: [
      { q: "Do you tow EVs in Mountain View?", a: "Flatbed-first standard." },
      { q: "What if Shoreline has an event?", a: "Tell us the event name — we route around detours and update ETA." },
      { q: "Can you pick up on Castro?", a: "Yes — we coordinate with foot traffic and outdoor dining." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "Commercial vans?", a: "GVWR first." },
      { q: "101 at rush?", a: "Honest ETAs based on live traffic." },
    ],
    images: { hero: img("light_suv_tree_lined"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "sunnyvale", anchorBlurb: "Lawrence & 101" },
      { slug: "palo-alto", anchorBlurb: "Alma & Stanford" },
      { slug: "menlo-park", anchorBlurb: "Sand Hill & Willow" },
      { slug: "redwood-city", anchorBlurb: "101 toward Seaport" },
      { slug: "san-jose", anchorBlurb: "South on 101 / 87" },
      { slug: "cupertino", anchorBlurb: "280 toward Apple" },
    ],
    relatedGuides: [
      { slug: "tow-truck-mountain-view-shoreline", title: "Shoreline Amphitheatre tow guide" },
      { slug: "flatbed-ev-towing-san-mateo-checklist", title: "Flatbed EV towing checklist" },
    ],
    serviceHighlights: [
      { title: "Shoreline & campus EV flatbed", body: "Office loops and charging islands with height-aware ramps.", imageId: "light_rivian_ev", featured: true },
      { title: "Castro downtown care", body: "Pedestrian-first loading on weekend nights.", imageId: "light_suv_tree_lined" },
      { title: "101 rapid response", body: "Shoulder staging with merge safety.", imageId: "light_suv_highway" },
    ],
    localKnowledge: [
      { icon: "Route", title: "Event detours", body: "Shoreline concerts reshape Rengstorff — we plan before rolling." },
      { icon: "Car", title: "EV density", body: "Flatbed default unless you confirm 2WD neutral tow approval." },
      { icon: "MapPin", title: "Bike lanes", body: "We avoid blocking Stevens Creek Trail crossings." },
      { icon: "ShieldCheck", title: "Trust", body: "Soft straps and photo-ready securement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Shoreline", label: "Event-aware" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Flatbed", label: "EV standard" },
    ],
    testimonials: [
      { name: "Stephanie W.", neighborhood: "Whisman Station", vehicle: "Rivian R1S", quote: "Office loop was chaos — they still threaded the flatbed in cleanly." },
      { name: "Ben H.", neighborhood: "Old Mountain View", vehicle: "Porsche Macan", quote: "Castro on a Saturday night — patient, professional, no horn honking." },
      { name: "Neha P.", neighborhood: "Monta Loma", vehicle: "Hyundai Ioniq 5", quote: "Flatbed operator knew EV tie-downs cold." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("santa-clara", "Santa Clara"),
    heroKicker: "Levi's, Central Expy & 101 / 880 cross",
    metaTitle: "Santa Clara Towing | Levi's, Central Expy & 101",
    metaDescription:
      "Santa Clara tow trucks for US-101, I-880, and Central Expressway. Live dispatch, flatbed EV moves, and stadium-event-aware routing.",
    h1: "Santa Clara Towing Around Levi's, Central Expressway & 101",
    heroSubhead: "From Great America Parkway offices to El Camino retail, dispatch routes crews who understand stadium surge and 880 shoulder heat.",
    neighborhoodIntro:
      "Santa Clara sits at 101 / 880 / Central Expy pressure. We plan for Levi's event detours, Great America traffic, and tech-campus EV density.",
    localIntro:
      "Post-game gridlock or a dead fleet van near Patrick Henry needs operators who know Santa Clara’s one-way changes during events. Heavy Haulers coordinates ETAs with stadium nights in mind and keeps flatbed-first discipline for EV-heavy commuter pockets.",
    primaryKeyword: "santa clara towing",
    secondaryKeywords: ["tow truck santa clara", "levis stadium tow", "central expy towing", "flatbed santa clara"],
    longTailKeywords: ["great america pkwy towing", "ev towing santa clara", "880 santa clara tow truck", "agnew tow"],
    lsiTerms: ["levis", "central", "101", "880", "ev", "flatbed"],
    neighborhoodsServed: ["Old Quad", "Rivermark", "North Santa Clara", "Agnew", "Koreatown", "Westwood Estates", "Briarwood", "Central Park", "Lawrence-Caltrain corridor", "El Camino corridor"],
    freeways: ["US-101", "I-880", "CA-237", "Central Expy / Lawrence network"],
    landmarks: ["Levi's Stadium", "California's Great America", "Santa Clara University area", "Santa Clara Convention Center", "Agnew Village", "Central Expressway"],
    confidencePoints: [
      { title: "Stadium surge awareness", body: "Event nights change one-ways and parking — dispatch adapts ETAs." },
      { title: "880 / 101 cross expertise", body: "We route for time-of-day choke points near the interchange." },
      { title: "EV & fleet flatbed-first", body: "Commuter EVs and campus shuttles get protective loading." },
      { title: "Central Expy merge discipline", body: "Expressway merges need cones and patience." },
      { title: "Transparent scope", body: "Plan confirmed before hookup." },
    ],
    commonScenarios: [
      "880 shoulder stalls near Brokaw",
      "Great America Pkwy office lot EV flatbeds",
      "Levi's event night pickups",
      "Central Expy overheating",
      "El Camino retail breakdowns",
    ],
    faqs: [
      { q: "Do you tow during Levi's events?", a: "Yes — expect adjusted ETAs; we route with live traffic and event detours." },
      { q: "EV towing?", a: "Flatbed-first standard." },
      { q: "Can you reach Rivermark?", a: "Yes — guard gate instructions help when applicable." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "880 vs 101?", a: "Dispatch picks fastest legal approach based on your pin and live closures." },
      { q: "Commercial vans?", a: "GVWR first." },
    ],
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("medium_att_service_truck"), img("light_luxury_flatbed")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-jose", anchorBlurb: "Downtown & SJC" },
      { slug: "sunnyvale", anchorBlurb: "Lawrence & 101" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880" },
      { slug: "cupertino", anchorBlurb: "Stevens Creek & 280" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & Castro" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
    ],
    serviceHighlights: [
      { title: "Stadium night routing", body: "Event detours, one-way shifts, and honest ETAs.", imageId: "light_suv_highway", featured: true },
      { title: "880 / 101 interchange rescue", body: "Shoulder staging with CHP awareness.", imageId: "medium_commercial_truck_recovery" },
      { title: "EV office flatbed", body: "Flatbed-first for Rivermark and Central Pkwy EVs.", imageId: "light_rivian_ev" },
    ],
    localKnowledge: [
      { icon: "Clock", title: "Event clocks", body: "Game nights add 10–25 minutes — we say so up front." },
      { icon: "Route", title: "Brokaw / 880", body: "Freight-heavy segment — we respect truck merge timing." },
      { icon: "Car", title: "EV density", body: "Flatbed default unless cleared." },
      { icon: "ShieldCheck", title: "Fleet docs", body: "Photo-ready for motor pool reimbursement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "Levi's-aware", label: "Event routing" },
      { value: "24/7", label: "Live dispatch" },
      { value: "880/101", label: "Interchange fluency" },
    ],
    testimonials: [
      { name: "Derek F.", neighborhood: "Rivermark", vehicle: "Tesla Model S", quote: "Post-game traffic was insane — they still communicated every step." },
      { name: "Anita G.", neighborhood: "Old Quad", vehicle: "Honda Odyssey", quote: "Transmission failure near SCU — fast, kind, professional." },
      { name: "Wei Z.", neighborhood: "Agnew", vehicle: "Ford Transit", quote: "Commercial van, right truck. Dispatch asked the right GVWR questions." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("cupertino", "Cupertino"),
    heroKicker: "Stevens Creek, 280 & Apple-campus density",
    metaTitle: "Cupertino Towing | Stevens Creek, 280 & EV Flatbed",
    metaDescription:
      "Cupertino tow trucks for I-280, Stevens Creek Blvd, and De Anza. Live dispatch, flatbed-first EV transport, and residential hill awareness.",
    h1: "Cupertino Towing Along Stevens Creek, 280 & the Foothill Pocket",
    heroSubhead: "From De Anza College traffic to Monta Vista hills, dispatch routes crews who respect school zones and EV-dense arterials.",
    neighborhoodIntro:
      "Cupertino blends high-performing schools, steep foothill pockets, and intense 280 commuting. We plan for Stevens Creek retail congestion and tight Monta Vista streets.",
    localIntro:
      "A bricked 12V outside Main Street Cupertino or a flatbed request from a Monta Vista driveway needs operators who won’t scrape air dams on grade. Heavy Haulers asks for driveway pitch photos when helpful and defaults to flatbed-first for AWD family SUVs common here.",
    primaryKeyword: "cupertino towing",
    secondaryKeywords: ["tow truck cupertino", "i-280 cupertino", "stevens creek towing", "flatbed cupertino"],
    longTailKeywords: ["apple campus area tow", "de anza college tow truck", "monta vista hills towing", "ev towing cupertino"],
    lsiTerms: ["280", "stevens creek", "de anza", "ev", "flatbed", "hills"],
    neighborhoodsServed: ["Monta Vista", "Rancho Rinconada", "Oak Valley", "Lynbrook", "Homestead", "Seven Springs", "Stevens Creek", "Strawberry", "Chesterfield", "Portal"],
    freeways: ["I-280", "I-880", "CA-85"],
    landmarks: ["Apple Park vicinity", "De Anza College", "Main Street Cupertino", "Stevens Creek Blvd retail", "Memorial Park", "Rancho San Antonio Preserve approaches"],
    confidencePoints: [
      { title: "280 commuter expertise", body: "Foothill-grade merges and evening surge handled with honest ETAs." },
      { title: "EV-dense arterial fluency", body: "Flatbed-first for Tesla-heavy Stevens Creek traffic." },
      { title: "School zone respect", body: "We avoid horn spam and keep speeds low near campuses." },
      { title: "Hill driveway discipline", body: "Winch angles and chocks planned before arrival when grade is steep." },
      { title: "Transparent scope", body: "Plan confirmed before hookup." },
    ],
    commonScenarios: [
      "280 overheating near Foothill Expy",
      "Stevens Creek retail lot no-starts",
      "Monta Vista hill parking brake issues",
      "De Anza pickup zone assists",
      "EV flatbed from Main Street chargers",
    ],
    faqs: [
      { q: "Do you tow Teslas in Cupertino?", a: "Flatbed-first with tow mode guidance." },
      { q: "What about steep driveways?", a: "Share grade and whether wheels lock — we may add winch assist." },
      { q: "Can you pick up near De Anza?", a: "Yes — follow campus traffic patterns and share the nearest lot letter." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "280 at night?", a: "We stage with full reflective kit — truck-heavy corridor." },
      { q: "Commercial vans?", a: "GVWR first." },
    ],
    images: { hero: img("light_rivian_ev"), services: [img("light_luxury_flatbed"), img("light_suv_highway"), img("light_suv_tree_lined")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "sunnyvale", anchorBlurb: "Lawrence & 101" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & Castro" },
      { slug: "san-jose", anchorBlurb: "Willow Glen & 87" },
      { slug: "santa-clara", anchorBlurb: "Levi's & Central Expy" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880/680" },
      { slug: "palo-alto", anchorBlurb: "Sand Hill & Stanford" },
    ],
    serviceHighlights: [
      { title: "EV & 280 commuter flatbed", body: "Foothill surge and EV-dense arterials.", imageId: "light_rivian_ev", featured: true },
      { title: "Stevens Creek retail rescue", body: "Tight lot discipline with pedestrian safety.", imageId: "light_luxury_flatbed" },
      { title: "Hill driveway winch", body: "Monta Vista and Seven Springs grade awareness.", imageId: "light_suv_tree_lined" },
    ],
    localKnowledge: [
      { icon: "MountainSnow", title: "Foothill grade", body: "Cooling and brake fade show up on hot climb days — we ask symptoms first." },
      { icon: "Route", title: "280 vs 85", body: "Dispatch picks approach based on closures and time of day." },
      { icon: "Car", title: "EV mix", body: "Assume flatbed unless cleared." },
      { icon: "ShieldCheck", title: "Trust", body: "Soft straps and calm communication." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "280", label: "Foothill fluency" },
      { value: "24/7", label: "Live dispatch" },
      { value: "EV-first", label: "Flatbed standard" },
    ],
    testimonials: [
      { name: "Lisa C.", neighborhood: "Monta Vista", vehicle: "Tesla Model X", quote: "Steep driveway — they brought chocks without me asking." },
      { name: "Andrew Y.", neighborhood: "Rancho Rinconada", vehicle: "Lexus RX", quote: "Stevens Creek traffic was brutal — ETA updates were honest and helpful." },
      { name: "Fatima A.", neighborhood: "Homestead", vehicle: "VW ID.4", quote: "Flatbed operator was patient with my questions. Felt safe." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("milpitas", "Milpitas"),
    heroKicker: "Great Mall, 880 / 680 merge & McCarthy corridors",
    metaTitle: "Milpitas Towing | 880, 680 & Great Mall Service",
    metaDescription:
      "Milpitas tow trucks for I-880, I-680, and McCarthy Ranch. Live dispatch, flatbed EV moves, and industrial routing toward Warm Springs BART.",
    h1: "Milpitas Towing at the 880 / 680 Merge & Great Mall Retail",
    heroSubhead: "From McCarthy Ranch to Dixon Landing, dispatch routes crews who understand merge heat, outlet traffic, and BART-adjacent pickups.",
    neighborhoodIntro:
      "Milpitas is a freeway pressure cooker with dense retail and logistics. We plan for 880 / 680 stacking, Great Mall weekend traffic, and industrial aprons along McCarthy.",
    localIntro:
      "A seized caliper near the 680 / 880 interchange or a fleet van at a McCarthy loading dock needs GVWR honesty up front. Heavy Haulers routes medium-duty when needed and keeps flatbed-first defaults for EV shoppers leaving Great Mall.",
    primaryKeyword: "milpitas towing",
    secondaryKeywords: ["tow truck milpitas", "i-880 milpitas", "great mall towing", "flatbed milpitas"],
    longTailKeywords: ["680 880 merge tow truck", "mccarthy ranch towing", "warm springs bart tow milpitas", "ev towing milpitas"],
    lsiTerms: ["880", "680", "great mall", "ev", "flatbed", "industrial"],
    neighborhoodsServed: ["Midtown", "Sinnott", "Jacklin", "Piedmont", "Curtner", "Beresford", "Arizona", "Yosemite", "North Milpitas", "McCarthy Ranch", "Great Mall vicinity"],
    freeways: ["I-880", "I-680", "CA-237"],
    landmarks: ["Great Mall of the Bay Area", "McCarthy Ranch retail", "Ed R. Levin County Park", "Warm Springs / South Fremont BART (adjacent)", "Jose Higuera Adobe area", "Milpitas Civic Center"],
    confidencePoints: [
      { title: "880 / 680 merge expertise", body: "We stage with cones and CHP awareness on shoulder-less segments." },
      { title: "Great Mall weekend fluency", body: "Outlet traffic and pedestrian-heavy lots get patient staging." },
      { title: "Industrial GVWR depth", body: "Medium-duty for loaded vans and small box trucks." },
      { title: "EV flatbed-first", body: "Protective loading for commuter EVs." },
      { title: "Honest ETAs", body: "Merge surge means real talk — not fantasy windows." },
    ],
    commonScenarios: [
      "880 / 680 merge overheating",
      "Great Mall parking lot jump failures",
      "McCarthy industrial van tows",
      "CA-237 shoulder assists",
      "BART-adjacent kiss-and-ride pickups",
    ],
    faqs: [
      { q: "How fast near the 880 / 680 merge?", a: "Live ETA based on interchange stacking — we update if a new incident appears." },
      { q: "Do you tow EVs?", a: "Flatbed-first standard." },
      { q: "Can you handle work trucks?", a: "Yes — GVWR first." },
      { q: "Great Mall on Black Friday?", a: "We plan extra staging time — dispatch sets realistic windows." },
      { q: "Are you 24/7?", a: "Yes." },
      { q: "237 toward the Bay?", a: "Yes — direction and exit help." },
    ],
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("medium_commercial_truck_recovery"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
      { slug: "san-jose", anchorBlurb: "Downtown & SJC" },
      { slug: "santa-clara", anchorBlurb: "Levi's & 101" },
      { slug: "hayward", anchorBlurb: "880 toward the Bay" },
      { slug: "pleasanton", anchorBlurb: "680 north Tri-Valley" },
      { slug: "livermore", anchorBlurb: "580 & Altamont" },
    ],
    serviceHighlights: [
      { title: "880 / 680 merge rescue", body: "Cone discipline and CHP-aware staging in high-pressure merge zones.", imageId: "light_suv_highway", featured: true },
      { title: "Great Mall retail flatbed", body: "EV shoppers and family SUVs with tight lot patience.", imageId: "light_rivian_ev" },
      { title: "McCarthy industrial assist", body: "Medium-duty for fleet vans and equipment moves.", imageId: "medium_commercial_truck_recovery" },
    ],
    localKnowledge: [
      { icon: "Route", title: "Merge math", body: "A single incident can add 20 minutes — we reset ETAs immediately." },
      { icon: "Building2", title: "Industrial aprons", body: "McCarthy yards need dock numbers and forklift questions." },
      { icon: "Car", title: "EV mix", body: "Flatbed default unless cleared." },
      { icon: "ShieldCheck", title: "Trust", body: "DOT-compliant securement." },
    ],
    stats: [
      { value: "Under 15 min", label: "Avg dispatch after quote approval" },
      { value: "880/680", label: "Merge experts" },
      { value: "24/7", label: "Live dispatch" },
      { value: "Fleet", label: "Medium-duty ready" },
    ],
    testimonials: [
      { name: "Oscar R.", neighborhood: "Jacklin", vehicle: "Chevy Silverado", quote: "Merge was a nightmare — they still found me and kept me calm." },
      { name: "Tina L.", neighborhood: "McCarthy Ranch", vehicle: "Tesla Model 3", quote: "Outlet traffic chaos — flatbed operator was a pro." },
      { name: "George H.", neighborhood: "Midtown", vehicle: "Isuzu NPR", quote: "Right truck for our GVWR. Fleet manager approved invoice same day." },
    ],
    signatureColor: "warning",
  },
];
