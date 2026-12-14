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
    heroKicker: "Dispatched from our Concord yard on Folsom Court",
    metaTitle: "Concord Towing | 24/7 Flatbed and Heavy Duty | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and heavy trucks in Concord, CA 24 hours a day from our yard on Folsom Court, covering I-680, Highway 4 and Highway 242.",
    h1: "Concord Towing on I-680, Highway 4 and Around Town",
    heroSubhead: "A Concord based crew for cars, EVs, work trucks and semis, on the freeway or in your driveway.",
    localIntro: "Heavy Haulers serves Concord from 4075 Folsom Court in the north part of the city, near Highway 4. Concord is where I-680, Highway 4 and Highway 242 come together, so a large share of our calls are freeway breakdowns and collisions. The rest come from neighborhoods off Clayton Road and Willow Pass Road, the shopping areas around Sunvalley, the two BART stations and the businesses in North Concord. One call to dispatch gets you a quote and the right size of truck.",
    neighborhoodIntro: "We tow across Concord, from downtown and Todos Santos Plaza to the Clayton Road and Monument Boulevard corridors, North Concord and the streets near Buchanan Field. On the freeways we cover I-680, Highway 4 and Highway 242 through the city, and we take vehicles on to Walnut Creek, Pleasant Hill, Martinez, Pittsburg or wherever your shop is.",
    confidencePoints: [
      {
        "title": "Based in Concord",
        "body": "The trucks are on Folsom Court, minutes from Highway 4 and 242, so help does not have to cross the Caldecott Tunnel or the Benicia Bridge to reach you."
      },
      {
        "title": "Cars through semis",
        "body": "Flatbeds for passenger cars and EVs, medium duty wreckers for vans and box trucks, and heavy wreckers for tractor trailers are all dispatched from the same number."
      },
      {
        "title": "Clear about timing",
        "body": "A crash on 680 can slow the whole area. Dispatch tells you where the truck is and when to expect it."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty and flatbed towing",
        "body": "Family cars, SUVs and pickups from home, work, Sunvalley or a freeway shoulder, towed to the shop or address you pick.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "EV towing",
        "body": "Electric cars are moved on a flatbed with every wheel off the ground. Tell the dispatcher the model and whether it will shift into neutral.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Delivery vans, contractor trucks, box trucks and shuttle buses from business parks and job sites around Concord.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers, dump trucks and buses on Highway 4 and I-680, including recoveries after a crash or a rollover.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Excavators, skid steers, lifts and other machinery hauled between Concord job sites, rental yards and shops.",
        "imageId": "heavy_cat_dozer_golden_hour"
      }
    ],
    commercialIntro: "Highway 4 carries steady truck traffic between I-680 and the industrial waterfront in Pittsburg and Antioch, and when a rig breaks down there we are close. Inside Concord, trucks over five tons have to stay on the city's truck routes unless they are making a pickup or delivery, and we plan heavy tows around that. Call with the weight, the load and the nearest exit or cross street.",
    localGuide: [
      {
        "title": "Freeway breakdowns in Concord",
        "body": "The Freeway Service Patrol covers I-680, Highway 4 and the Highway 242 corridor on weekdays from 5:30 a.m. to 7:30 p.m. Dial 511 and say \"Freeway Assist\" for a free tire change, a quick repair or a push to safety. It is not a ride to the repair shop: for that, or outside those hours, you need a tow company. When you call us from the freeway, give the route number, your direction and the last exit you passed. Concord has two separate junctions on 680, one with Highway 4 and one with Highway 242, and they are easy to mix up.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/about"
        }
      },
      {
        "title": "If Concord Police towed your car",
        "body": "Start with Concord Police Parking Services at (925) 671-3259. Police headquarters is at 1350 Galindo Street. Have your plate number and the details of the tow ready, and ask what you need to bring before you go. Under state law the owner can ask the agency that ordered the tow for a hearing within 10 days of the date on the notice. If California Highway Patrol ordered the tow from the freeway, the hearing request goes to CHP, not to the city.",
        "source": {
          "label": "Concord Police Traffic Unit",
          "url": "https://cityofconcord.org/1343/Traffic-Unit"
        }
      },
      {
        "title": "Parking at BART",
        "body": "Concord and North Concord/Martinez stations both have parking, and BART's daily fee parking is for stays of up to 24 hours. Longer trips need one of BART's multi day parking options. If your car will not start when you get back to the station, tell us which station and which lot or garage level.",
        "source": {
          "label": "BART parking guide",
          "url": "https://www.bart.gov/guide/parking"
        }
      },
      {
        "title": "Truck routes and express lanes",
        "body": "Concord's truck route map limits trucks over five tons to designated routes, except for necessary access to load or unload. On I-680 the express lanes in Contra Costa County operate Monday through Friday from 5 a.m. to 8 p.m.",
        "source": {
          "label": "City of Concord truck route map",
          "url": "https://www.cityofconcord.org/DocumentCenter/View/470/Truck-Route-Map-PDF"
        }
      }
    ],
    commonScenarios: [
      "Breakdowns on I-680 during the commute",
      "Trucks stopped on Highway 4",
      "Collision tows from Clayton Road and Willow Pass Road",
      "Cars that will not start at BART",
      "Dead batteries and lockups in the Sunvalley lots",
      "Contractor trucks and equipment moves"
    ],
    responseNote: "Concord calls are dispatched from Folsom Court. Response time usually starts at about 15 minutes and can be quicker when a truck is close. Commute hour backups on 680 and 4, calls on the edges of the city and heavy duty work add time. The dispatcher gives you an estimate up front. It is an estimate based on real conditions, not a guaranteed arrival time.",
    faqs: [
      {
        "q": "I am stuck where 680 meets Highway 4. What do you need to know?",
        "a": "The route you are on, the direction you were heading and the last exit sign you saw. Stay in the vehicle with your seat belt on if you are close to traffic, and call 911 if you are in a lane."
      },
      {
        "q": "Can you tow from the Concord or North Concord BART station?",
        "a": "Yes. Tell us the station and the lot or garage level. If the car is in a garage, the dispatcher will ask about clearance."
      },
      {
        "q": "Do you tow from Concord over to Walnut Creek or Martinez?",
        "a": "Yes. We regularly take vehicles to shops and dealers in neighboring cities. Give us the destination for a quote."
      },
      {
        "q": "Can you get into Buchanan Field?",
        "a": "Areas behind the airport fence are access controlled, so the airport or your hangar operator has to authorize entry. We can meet the vehicle at a public gate or parking area."
      },
      {
        "q": "Do you handle tractor trailers on Highway 4?",
        "a": "Yes. Tell dispatch the weight, what the trailer is carrying and whether the truck can roll, and we send a heavy wrecker."
      }
    ],
    primaryKeyword: "concord towing",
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
    testimonials: [
      { name: "Carlos M.", neighborhood: "Sunvalley", vehicle: "Toyota Highlander", quote: "Mall traffic was wild — they still threaded the flatbed in safely." },
      { name: "Janet P.", neighborhood: "North Concord", vehicle: "Tesla Model Y", quote: "680 shoulder at dusk — dispatcher stayed on the line until I saw brake lights." },
      { name: "Rick D.", neighborhood: "Willow Pass area", vehicle: "Freightliner M2", quote: "Right wrecker for our box truck. No drama." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("walnut-creek", "Walnut Creek"),
    heroKicker: "Covered from our Concord yard on Folsom Court",
    metaTitle: "Walnut Creek Towing | 24/7 Flatbed and Tow Trucks | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and trucks in Walnut Creek from our Concord yard. Downtown garages, Rossmoor, Ygnacio Valley and the 680 and 24 interchange. Call for a quote.",
    h1: "Walnut Creek Towing at the 680 and 24 Junction",
    heroSubhead: "Flatbed towing for cars and EVs and wrecker service for larger vehicles in Walnut Creek, sent from the yard in Concord.",
    localIntro: "Walnut Creek is built around the point where Highway 24 from Oakland meets I-680. Downtown, with its garages and shopping streets, sits right beside the interchange; Ygnacio Valley Road carries traffic east toward the medical centers and Concord; and Rossmoor fills the valley to the southwest. Heavy Haulers serves the city from 4075 Folsom Court in Concord, a short drive down 680 or Ygnacio Valley Road. Most calls here are cars and SUVs that need a flatbed to a dealer or shop. Tell dispatch your location and destination and you will get a price and a time.",
    neighborhoodIntro: "We tow across Walnut Creek: downtown and Broadway Plaza, Rossmoor, Tice Valley, Saranap, Walnut Heights, Northgate, Rancho San Miguel and the Shadelands business park, as well as Lafayette, Alamo and Pleasant Hill on its borders.",
    confidencePoints: [
      {
        "title": "No tunnel between us",
        "body": "Our trucks come from Concord on this side of the hills, so a backup at the Caldecott Tunnel does not delay them."
      },
      {
        "title": "Easy on the car",
        "body": "A flatbed is the default for the newer and electric cars that make up most of our Walnut Creek tows."
      },
      {
        "title": "Plain explanations",
        "body": "Dispatch takes the time to explain what will happen, which truck is coming and what it will cost before you agree."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars, luxury sedans and all wheel drive SUVs from downtown garages, Rossmoor carports and homes in Northgate, delivered to the dealer or shop you pick.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and pickups from a meter on Locust Street, the BART station lot or the shoulder of Ygnacio Valley Road.",
        "imageId": "light_suv_tree_lined"
      },
      {
        "title": "Medium duty towing",
        "body": "Delivery vans, shuttle buses and contractor trucks that serve the shops downtown, the medical offices and Shadelands.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Trucks, buses and motorhomes at the 680 and 24 interchange and along 680 toward Alamo.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Excavators, loaders and lifts hauled by lowboy to building and landscaping jobs, on the city's truck routes and within its permit hours.",
        "imageId": "heavy_cat_dozer_golden_hour"
      }
    ],
    commercialIntro: "Contractors moving large equipment through Walnut Creek should know the city's oversized load rules. Loads wider than 8 feet 6 inches, higher than 14 feet, longer than 65 feet, or heavier than 80,000 pounds need a city permit, must follow the established truck routes and generally travel only between 9 a.m. and 3:30 p.m. on weekdays. Give dispatch the dimensions when you call so we can tell you whether a permit is needed.",
    localGuide: [
      {
        "title": "72 hours on Walnut Creek streets",
        "body": "Vehicles may not be parked on a public street or alley for more than 72 hours in a row under Municipal Code section 3-5.1005. Abandoned vehicle reports filed online are reviewed Monday through Thursday, and the police take phone reports at 925-935-6400 on other days. If your car is stuck at the curb waiting for a repair, moving it to a driveway or a shop avoids the report.",
        "source": {
          "label": "Walnut Creek Police abandoned vehicles",
          "url": "https://www.walnutcreekpdca.gov/i-want-to/report/abandoned-vehicle"
        }
      },
      {
        "title": "If Walnut Creek Police had your car towed",
        "body": "Vehicle releases are handled by Police Services Officers at the station, 1666 North Main Street. Call the non emergency number, 925-943-5844, to ask what to bring and when the counter is staffed. State law, Vehicle Code section 22852, gives you 10 days from the date on the notice to request a hearing on the tow. After the release, we can tow the car from the storage yard if it will not drive.",
        "source": {
          "label": "Walnut Creek Police operations",
          "url": "https://www.walnutcreekpdca.gov/departments/police/about/operations-division"
        }
      },
      {
        "title": "Downtown garages stay open all night",
        "body": "The city's Broadway, Lesher Center and South Locust garages are open 24 hours a day. That means a car that fails to start after dinner or a show can be reached at any hour. Tell us the garage, the level and the clearance posted at the entrance so we can plan how to bring it out.",
        "source": {
          "label": "City of Walnut Creek downtown parking",
          "url": "https://www.walnutcreekca.gov/community/what-s-happening/parking-downtown"
        }
      },
      {
        "title": "Express lanes on 680",
        "body": "The I-680 Contra Costa express lanes run northbound from Alcosta Boulevard to Livorna Road, just south of Walnut Creek, and southbound from Marina Vista Avenue in Martinez to Alcosta Boulevard, passing through the city. They operate from 5 a.m. to 8 p.m. Monday through Friday and are free and open to all vehicles outside those hours.",
        "source": {
          "label": "Bay Area FasTrak, I-680 Contra Costa express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-i-680-contra-costa.shtml"
        }
      },
      {
        "title": "Freeway patrol on 680 and 24",
        "body": "The Freeway Service Patrol map shows coverage on I-680 and Highway 24 around Walnut Creek on weekdays from 5:30 a.m. to 7:30 p.m. Patrol trucks help for free and can move a disabled car off the freeway, but they do not deliver it to a repair shop. That second tow is ours.",
        "source": {
          "label": "511.org Freeway Service Patrol map and hours",
          "url": "https://511.org/sites/default/files/2026-05/2025%20FSP%20Map%20and%20Hours.pdf"
        }
      },
      {
        "title": "Moving oversized loads",
        "body": "Oversized loads generally have to follow the city's truck routes and travel between 9 a.m. and 3:30 p.m., Monday through Friday. The city issues the permit through its transportation staff.",
        "source": {
          "label": "City of Walnut Creek oversized load permits",
          "url": "https://www.walnutcreekca.gov/government/departments/transportation/oversized-load-permits"
        }
      }
    ],
    commonScenarios: [
      "Cars that will not start in downtown garages",
      "Breakdowns at the 680 and 24 interchange",
      "Dead batteries in Rossmoor",
      "Stalls on Ygnacio Valley Road",
      "Dealer and body shop transfers along North Main Street",
      "Cars left at the BART station that will not start"
    ],
    responseNote: "Walnut Creek is covered from our Concord yard. Response time usually starts at about 15 minutes and can be shorter when a truck is already on 680. Rossmoor, Tice Valley and the south end toward Alamo take longer, as does anything in the afternoon commute. Dispatch gives you the estimate before you commit. It is an estimate rather than a guarantee.",
    faqs: [
      {
        "q": "I live in Rossmoor and my car will not start. Can the driver get through the gate?",
        "a": "Yes. Let the gate staff know a tow truck is coming for you and give dispatch your entry and unit number. The driver will come to your carport or parking space."
      },
      {
        "q": "My car is on the third level of the South Locust garage. Can you reach it?",
        "a": "Yes. The garage is open 24 hours. Tell us the level and the posted clearance, and we will plan how to bring the car down to the street for loading."
      },
      {
        "q": "Do you tow on Highway 24 toward the Caldecott Tunnel?",
        "a": "Yes, on the Walnut Creek and Lafayette side. Inside the tunnel itself, Caltrans responds first and clears the vehicle out."
      },
      {
        "q": "Can you take my car to a dealership in Concord or Dublin?",
        "a": "Yes. Tell us which dealer. Most have an after hours key drop, and the quote covers the distance."
      },
      {
        "q": "Do you serve Lafayette, Alamo and Pleasant Hill?",
        "a": "Yes. All three border Walnut Creek and are covered from Concord."
      },
      {
        "q": "We need an excavator delivered downtown. When can it move?",
        "a": "If it counts as an oversized load, the city generally limits travel to 9 a.m. to 3:30 p.m. on weekdays and requires a permit. Give us the machine's size and we will tell you what applies."
      }
    ],
    primaryKeyword: "walnut creek towing",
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
    testimonials: [
      { name: "Heather N.", neighborhood: "Northgate", vehicle: "BMW X5", quote: "Broadway Saturday — they were patient with pedestrians and still fast." },
      { name: "Miguel A.", neighborhood: "Ygnacio Valley", vehicle: "Tesla Model 3", quote: "680 shoulder — dispatcher tracked CHP clearance with me." },
      { name: "Susan K.", neighborhood: "Rossmoor", vehicle: "Lexus RX", quote: "Calm, professional, exactly what you want when you are shaken up." },
    ],
    signatureColor: "blue",
  },
  {
    ...baseCity("richmond", "Richmond"),
    heroKicker: "Covered from Concord, west on Highway 4 and I-80",
    metaTitle: "Richmond Towing | 24/7 Car, Truck and Heavy Duty Towing | Heavy Haulers",
    metaDescription: "Towing in Richmond from Heavy Haulers. Cars, EVs, work trucks and tractor trailers on I-80, I-580, Richmond Parkway and around the port. Call for a quote and time estimate.",
    h1: "Richmond Towing, From I-80 to the Waterfront",
    heroSubhead: "Tow trucks for cars and for heavy commercial vehicles in Richmond, with dispatchers who will tell you plainly how far away the truck is.",
    localIntro: "Richmond is an industrial city on the bay. I-80 runs along its east side, I-580 crosses the south end on its way to the Richmond-San Rafael Bridge, and Richmond Parkway loops around the north past the refinery and warehouses. Between them are the port, rail yards, older neighborhoods and the hills of Point Richmond and El Sobrante. Heavy Haulers covers Richmond from our Contra Costa yard at 4075 Folsom Court in Concord. It is a real drive from there, by Highway 4 and I-80, and we say so when we quote a time. Give dispatch your location, the vehicle and its weight, and where it is headed.",
    neighborhoodIntro: "We tow throughout Richmond: downtown and the Iron Triangle, Point Richmond, Marina Bay, the Richmond Annex, Hilltop, North and East Richmond and the industrial waterfront, along with San Pablo, El Cerrito, Pinole and El Sobrante.",
    confidencePoints: [
      {
        "title": "Honest about the drive",
        "body": "Our nearest yard is in Concord. Dispatch tells you where the truck is starting from, so the estimate you hear is the real one."
      },
      {
        "title": "Heavy equipment available",
        "body": "With a port, a refinery and rail freight in town, many Richmond calls are for trucks, and we send wreckers rated for them."
      },
      {
        "title": "Day and night",
        "body": "A dispatcher answers at every hour, including for the early shifts along the waterfront."
      }
    ],
    serviceHighlights: [
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers, tankers, dump trucks and container chassis on I-80, I-580 and Richmond Parkway, loaded or empty.",
        "imageId": "heavy_semi_box_trailer",
        "featured": true
      },
      {
        "title": "Medium duty towing",
        "body": "Box trucks, service bodies and delivery vans from the warehouses along Harbour Way South and the distribution centers near Hilltop.",
        "imageId": "medium_industrial_pump"
      },
      {
        "title": "Flatbed and EV towing",
        "body": "Cars, crossovers and electric vehicles from Marina Bay, Point Richmond and the Annex, carried flat to the shop of your choice.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Light duty towing",
        "body": "Sedans and pickups from Macdonald Avenue, the BART and Amtrak station or the shoulder of San Pablo Avenue.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts, loaders and industrial machinery moved by lowboy between yards, plants and terminals.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Richmond's general plan maps truck routes that include Canal Boulevard, Garrard Boulevard, Harbour Way South, Richmond Parkway and West Cutting Boulevard, along with I-580 and I-80. Those are the streets we use to bring a wrecker in and take a disabled truck out. For a breakdown inside a terminal or plant gate, tell dispatch who controls access, since each site has its own entry procedure.",
    localGuide: [
      {
        "title": "Getting an impounded car released in Richmond",
        "body": "Have the license plate or VIN ready. The owner needs a valid California driver's license or has to bring a licensed driver, and the city says a currently registered vehicle can generally be released. Richmond Police Records is reached at 510-620-6675, extension 1, with public hours Monday through Friday from 8 a.m. to 5 p.m.; the department says vehicle releases continue after 5 p.m. as an essential service. Ask about the release fee when you call. We can tow the car from the yard afterward.",
        "source": {
          "label": "Richmond Police Records Section",
          "url": "https://www.richmondca.gov/977/Records-Section"
        }
      },
      {
        "title": "72 hours for running cars, less for cars that do not run",
        "body": "The city allows operable, registered vehicles to park on the street for up to 72 hours and states that inoperable vehicles will be towed. Abandoned vehicles are reported at 510-620-6644. If your car has stopped running at the curb, it is already the kind of vehicle the city removes, so arrange a tow instead of waiting.",
        "source": {
          "label": "City of Richmond parking enforcement",
          "url": "https://www.richmondca.gov/2818/Parking-Enforcement"
        }
      },
      {
        "title": "Street sweeping",
        "body": "Stay out of posted sweeping areas for the entire posted period, even after the sweeper has passed. Most residential streets in Richmond are swept on a monthly rotation, and commercial areas and busy corridors every week. Cars left in the restricted area can be cited.",
        "source": {
          "label": "City of Richmond street sweeping FAQs",
          "url": "https://www.richmondca.gov/4920/FAQs-Street-Sweeping"
        }
      },
      {
        "title": "Freeway patrol, and the bridge is separate",
        "body": "The Freeway Service Patrol map shows coverage on parts of I-80 and I-580 around Richmond on weekdays from 5:30 a.m. to 7:30 p.m., with weekend afternoon service on one beat. The Richmond-San Rafael Bridge is marked separately as bridge tow service, not patrol coverage. Either way, the free help ends at a safe spot off the roadway, and the tow to a shop is a separate call.",
        "source": {
          "label": "511.org Freeway Service Patrol map and hours",
          "url": "https://511.org/sites/default/files/2026-05/2025%20FSP%20Map%20and%20Hours.pdf"
        }
      },
      {
        "title": "Truck routes",
        "body": "The city's truck route map lists Canal Boulevard, Garrard Boulevard, Harbour Way South, Richmond Parkway, West Cutting Boulevard, I-580 and I-80. The city notes the map is for information and may be updated by its engineering staff.",
        "source": {
          "label": "City of Richmond truck route map",
          "url": "https://www.ci.richmond.ca.us/DocumentCenter/View/57334/Truck-Route-Map-MOD-Nov16"
        }
      }
    ],
    commonScenarios: [
      "Truck breakdowns on I-80 near Hilltop and San Pablo Dam Road",
      "Stalls on I-580 approaching the bridge",
      "Loaded trucks down on Richmond Parkway",
      "Cars that stopped running at the curb",
      "Vehicles that will not start at the BART station",
      "Equipment moves along the waterfront"
    ],
    responseNote: "Richmond is the farthest Contra Costa city from our Concord yard. Response time starts at about 15 minutes only when one of our trucks is already working in west county; when it has to come from Concord, plan on considerably longer, more so when I-80 is backed up. Dispatch tells you which applies before you agree, and whatever time you are given is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "How long does it take you to get to Richmond?",
        "a": "It depends on where the nearest truck is. If one is already in west Contra Costa it can be about 15 minutes. From Concord it is a longer trip. Dispatch tells you the real estimate on the call."
      },
      {
        "q": "Can you tow a tanker or a loaded dump truck?",
        "a": "Yes. Tell us the gross weight, what it is carrying and whether it is placarded. That determines the wrecker and the route."
      },
      {
        "q": "I broke down on the Richmond-San Rafael Bridge. Who comes?",
        "a": "The bridge has its own tow service that clears vehicles off the span. Once you are off the bridge, call us for the tow to a repair shop."
      },
      {
        "q": "Do you tow from Point Richmond and Marina Bay?",
        "a": "Yes. Tell us the street, and for Marina Bay the building or dock, since some lots are gated."
      },
      {
        "q": "Do you serve San Pablo, El Cerrito and Pinole?",
        "a": "Yes. They are covered along with Richmond and El Sobrante."
      },
      {
        "q": "My car died outside my house in Richmond. Can I leave it there?",
        "a": "Not for long. The city says inoperable vehicles on the street will be towed. We can move it to your driveway or to a shop."
      }
    ],
    primaryKeyword: "richmond towing",
    images: { hero: img("light_suv_highway"), services: [img("medium_commercial_truck_recovery"), img("light_rivian_ev"), img("heavy_semi_box_trailer")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "berkeley", anchorBlurb: "I-80 toward campus" },
      { slug: "oakland", anchorBlurb: "MacArthur Maze & 880" },
      { slug: "concord", anchorBlurb: "680 toward Central CC" },
      { slug: "walnut-creek", anchorBlurb: "680 hub & 24" },
      { slug: "hayward", anchorBlurb: "880 south East Bay" },
      { slug: "san-francisco", anchorBlurb: "Bay Bridge routing" },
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
    heroKicker: "Covered from Concord, east on Highway 4",
    metaTitle: "Antioch Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, pickups, RVs and trucks in Antioch and along Highway 4 from our Concord yard. Dispatch is live 24 hours. Call for a quote and time estimate.",
    h1: "Antioch Towing Along Highway 4 and the Delta",
    heroSubhead: "Tow trucks for commuters, families and working vehicles in Antioch, sent from our Contra Costa yard in Concord.",
    localIntro: "Antioch sits at the east end of Contra Costa County where Highway 4 meets Highway 160 and the bridge over the San Joaquin River. Thousands of residents drive Highway 4 to work every day, and the city has grown south across Lone Tree Way into new neighborhoods far from the old downtown on the river. Heavy Haulers covers Antioch from 4075 Folsom Court in Concord, east along Highway 4. We tow commuter cars, pickups and trailers, motorhomes and the trucks that use the Delta highways. Tell dispatch where you are and what you are driving.",
    neighborhoodIntro: "We tow throughout Antioch: Rivertown and the waterfront, the neighborhoods along A Street and Hillcrest Avenue, the southeast side around Lone Tree Way and Deer Valley Road, and the Highway 4 and Highway 160 corridors, plus Pittsburg, Oakley and Brentwood on either side.",
    confidencePoints: [
      {
        "title": "One highway from the yard",
        "body": "Folsom Court is close to Highway 4 in Concord, and Highway 4 runs straight to Antioch."
      },
      {
        "title": "Set up for trucks and trailers",
        "body": "Pickups with boats, travel trailers and motorhomes are common here, and dispatch asks about them so the right wrecker comes."
      },
      {
        "title": "Real estimates",
        "body": "East county is a longer drive for us, and the time dispatch gives you accounts for it."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty towing",
        "body": "Cars, SUVs and pickups from a shopping center on Lone Tree Way, a driveway off Hillcrest Avenue or the shoulder of Highway 4.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "Flatbed and EV towing",
        "body": "Electric and all wheel drive cars from the newer neighborhoods on the south side, carried flat to dealers and shops in Antioch, Concord or beyond.",
        "imageId": "light_rivian_ev"
      },
      {
        "title": "RV, boat trailer and medium duty towing",
        "body": "Motorhomes, travel trailers, boat trailers and work trucks, including rigs heading to and from the Delta.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Heavy duty towing",
        "body": "Tractor trailers and farm and construction trucks on Highway 4 and Highway 160.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Tractors, loaders and other machinery moved by lowboy between job sites, farms and equipment yards in east county.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "For trucks on Highway 4 and Highway 160, tell dispatch the direction, the nearest exit, the gross weight and the load. If you are stopped on the Antioch Bridge itself, Caltrans responds on the regional bridges; our part starts once the truck is off the span. For farm and construction equipment, the weight and dimensions let us send the right trailer.",
    localGuide: [
      {
        "title": "Getting a release from Antioch Police",
        "body": "The registered owner picks up the release at the Antioch Police Department front counter, 300 L Street. Bring a valid driver's license, the plate number or VIN, and proof of current registration or a DMV one day moving pass, and be ready to pay the city's release fee. If you do not have a valid license, bring someone who does. The Records Unit is at 925-779-6830 and the lobby is open Monday through Friday from 8 a.m. to 5 p.m. We can tow the car from the yard once you have the release.",
        "source": {
          "label": "Antioch Police Records Unit",
          "url": "https://www.antiochca.gov/495/APD-Records-Unit"
        }
      },
      {
        "title": "72 hours, and signed 2 to 4 a.m. zones",
        "body": "Municipal Code section 4-5.1206 prohibits parking a vehicle on a street or alley for more than 72 hours in a row and allows the police to remove it. The same section bans parking between 2 and 4 a.m. on streets where signs say so. A car that has broken down at the curb should be moved before either limit catches it.",
        "source": {
          "label": "Antioch Municipal Code 4-5.1206",
          "url": "https://codelibrary.amlegal.com/codes/antioch/latest/antioch_ca/0-0-0-21288"
        }
      },
      {
        "title": "Where an RV can be kept",
        "body": "Antioch issues an RV storage permit for keeping one RV in a front driveway, set back three feet from the sidewalk and from the neighboring property. No permit is needed to store one in a side or rear yard behind a six foot fence or gate on a paved or gravel surface. This is about private property, not the street. If you need a motorhome or trailer moved into position or taken to a storage lot, we can tow it.",
        "source": {
          "label": "City of Antioch RV storage permit",
          "url": "https://www.antiochca.gov/302/RV-Storage-Permit"
        }
      },
      {
        "title": "Freeway patrol on Highway 4",
        "body": "The Freeway Service Patrol map shows a beat on Highway 4 in eastern Contra Costa County, working weekdays from 5:30 a.m. to 7:30 p.m. The service is free and limited: a quick fix if possible, or a tow off the freeway to a safe place. From that point, call us to take the vehicle to a repair shop or home.",
        "source": {
          "label": "511.org Freeway Service Patrol map and hours",
          "url": "https://511.org/sites/default/files/2026-05/2025%20FSP%20Map%20and%20Hours.pdf"
        }
      },
      {
        "title": "Overnight at the BART station",
        "body": "BART's daily fee parking covers stays of up to 24 hours. For several nights in a row you need its multi day reserved parking, and you have to be using BART for the trip. A car that will not start in the Antioch station lot should be dealt with before it passes the 24 hour mark.",
        "source": {
          "label": "BART parking overview",
          "url": "https://www.bart.gov/guide/parking"
        }
      }
    ],
    commonScenarios: [
      "Commuter breakdowns on Highway 4 near Hillcrest Avenue and Lone Tree Way",
      "Cars that will not start in shopping center lots",
      "Boat and travel trailers with blown tires or bearings",
      "Overheated vehicles in summer heat",
      "Cars at the BART station that will not start",
      "Long tows to dealers in Concord and Walnut Creek"
    ],
    responseNote: "Antioch is covered from our Concord yard, a drive east on Highway 4. Response time starts at about 15 minutes when a truck is already in east county; from Concord it is longer, and the afternoon commute on Highway 4 adds to it. Dispatch tells you where the truck is coming from and gives you an estimate. It is not a guarantee.",
    faqs: [
      {
        "q": "My boat trailer lost a wheel on Highway 160. Can you help?",
        "a": "Yes. Tell us the size of the boat and trailer and whether the tow vehicle is still drivable. We can carry the trailer and boat on a flatbed or tow the whole rig."
      },
      {
        "q": "Do you tow to dealers outside Antioch?",
        "a": "Yes. Many makes have their nearest dealer in Concord, Walnut Creek or Brentwood. Give us the address and the quote will cover the trip."
      },
      {
        "q": "What do I need for a vehicle release in Antioch?",
        "a": "A valid license, the plate or VIN, and current registration or a DMV moving pass, at the police front counter on L Street during lobby hours. There is a city release fee."
      },
      {
        "q": "Can you tow my motorhome into my side yard?",
        "a": "We can bring it to your property and position it as far as the wrecker can safely go. Tell us the gate width and the surface."
      },
      {
        "q": "Do you serve Pittsburg, Oakley and Brentwood?",
        "a": "Yes. They are covered together with Antioch from our Concord yard."
      },
      {
        "q": "It is over 100 degrees and my car overheated on Highway 4. What should I do while I wait?",
        "a": "Pull as far right as you can, turn the engine off and do not open the radiator cap. If it is safe, wait away from traffic, and call 911 if anyone feels ill from the heat."
      }
    ],
    primaryKeyword: "antioch towing",
    images: { hero: img("heavy_oversize_sunset"), services: [img("light_suv_highway"), img("medium_commercial_truck_recovery"), img("light_rivian_ev")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "concord", anchorBlurb: "680 & Willow Pass" },
      { slug: "stockton", anchorBlurb: "CA-4 toward Central Valley" },
      { slug: "walnut-creek", anchorBlurb: "680 west toward BART hub" },
      { slug: "richmond", anchorBlurb: "I-80 toward bridges" },
      { slug: "oakland", anchorBlurb: "880 toward the Bay" },
      { slug: "livermore", anchorBlurb: "580 Altamont connector" },
    ],
    testimonials: [
      { name: "Terrence B.", neighborhood: "Sand Creek", vehicle: "Isuzu NPR", quote: "Dock codes, PPE, GVWR — they asked the right questions before showing up." },
      { name: "Maria G.", neighborhood: "Deer Valley", vehicle: "Tesla Model Y", quote: "BART lot at night — I felt safe with their communication." },
      { name: "Steve W.", neighborhood: "Rivertown", vehicle: "Ford F-150", quote: "CA-4 shoulder in wind — crew was dialed in." },
    ],
    signatureColor: "orange",
  },
];
