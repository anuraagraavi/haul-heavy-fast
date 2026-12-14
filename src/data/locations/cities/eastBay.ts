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
    heroKicker: "Dispatched from our San Leandro yard on Washington Avenue",
    metaTitle: "Oakland Towing | 24/7 Car, Truck and Heavy Duty Towing | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, work trucks and tractor trailers in Oakland around the clock from our San Leandro yard. I-880, I-580, the port and the hills. Call for a quote.",
    h1: "Oakland Towing, From the Port to the Hills",
    heroSubhead: "Flatbeds, medium wreckers and heavy wreckers for anything that breaks down in Oakland, sent from just across the city line.",
    localIntro: "Oakland is the East Bay's crossroads. I-880 carries the port's truck traffic along the flats, I-580 runs above it past the hills, and 980 and Highway 24 tie them together near downtown. Heavy Haulers covers the city from 14305 Washington Avenue in San Leandro, a few minutes below the Oakland line off I-880. We tow commuter cars from Rockridge and Montclair, delivery vans from Fruitvale and tractor trailers from the streets around the port. Dispatch asks what the vehicle is, how heavy it is and where it is going, because in Oakland the answer decides both the truck and the route.",
    neighborhoodIntro: "We tow all over Oakland: downtown and Jack London Square, West Oakland, Temescal, Rockridge, the Laurel and Dimond districts, Fruitvale, East Oakland, Montclair and the hills, and the airport area along Hegenberger Road. Piedmont, Emeryville and Alameda are covered by the same trucks.",
    confidencePoints: [
      {
        "title": "A yard just south of the city",
        "body": "San Leandro borders East Oakland, so our trucks are on I-880 or International Boulevard toward you within minutes of the call."
      },
      {
        "title": "Trucks for every weight",
        "body": "Oakland calls range from compact cars to loaded container chassis, and we send flatbeds, medium wreckers or heavy wreckers to suit."
      },
      {
        "title": "Routes planned around the rules",
        "body": "Heavy vehicles cannot use I-580 through most of Oakland, and dispatch plans around that before the truck leaves."
      }
    ],
    serviceHighlights: [
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractors, container chassis, buses and dump trucks on I-880, around the port and along the industrial streets of East Oakland, including loaded units and rollovers.",
        "imageId": "heavy_semi_box_trailer",
        "featured": true
      },
      {
        "title": "Flatbed and EV towing",
        "body": "Electric and all wheel drive cars from garages in Uptown, driveways in Rockridge and chargers around the city, carried with every wheel off the road.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Light duty towing",
        "body": "Cars and pickups from a street in Temescal, the Coliseum lot or the shoulder of Highway 13, taken to your shop or home anywhere in the Bay Area.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Medium duty towing",
        "body": "Box trucks, step vans, food trucks and shuttle buses, a large share of what moves through Fruitvale, Jack London and the airport business parks.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Hillside recovery",
        "body": "Vehicles that have left a narrow road or a steep driveway in Montclair and the hills, winched back up before they are towed.",
        "imageId": "light_hillside_recovery"
      }
    ],
    commercialIntro: "Truckers and dispatchers call us for breakdowns in and around the Port of Oakland, on I-880 and in the warehouse districts. Have the gross weight, the load and the container or trailer type ready. Two Oakland rules shape most heavy tows: trucks over 9,000 pounds are not allowed on I-580 between Grand Avenue and the San Leandro line, and truck parking in West Oakland is prohibited except where signs allow it, so a disabled rig there needs to be moved rather than parked.",
    localGuide: [
      {
        "title": "Trucks are kept off I-580",
        "body": "Caltrans bars trucks over 9,000 pounds from 8.7 miles of I-580 between Grand Avenue in Oakland and Foothill Boulevard in San Leandro; passenger buses and paratransit vehicles are the stated exceptions. Heavy traffic runs on I-880 instead. When a heavy vehicle has to be towed across Oakland, the same limit applies to how we route it.",
        "source": {
          "label": "Caltrans truck restrictions, Route 580",
          "url": "https://dot.ca.gov/programs/traffic-operations/legal-truck-access/restrict-route-580"
        }
      },
      {
        "title": "Where trucks and trailers can park",
        "body": "Oakland restricts street parking for commercial vehicles over 10,000 pounds and for those more than 22 feet long. Outside West Oakland they cannot park in residential districts; inside West Oakland they cannot park anywhere unless a sign allows it. A trailer detached from its tractor may not be left on a city street except while it is being loaded or unloaded.",
        "source": {
          "label": "City of Oakland truck parking rules",
          "url": "https://www.oaklandca.gov/Public-Safety-Streets/Parking-Vehicles/Truck-Parking-Rules"
        }
      },
      {
        "title": "If your car was towed in Oakland",
        "body": "The city tows cars that have been tagged for sitting in one place for more than three days, among other reasons. If you think a tow was a mistake, the City of Oakland Administrative Hearing Examiner takes requests for a tow hearing at 510-238-4484 and can waive fees. For a stolen car that was recovered and towed, the release form comes from the Oakland Police Records Division at 455 7th Street, room 306; bring your driver's license and proof that you are the registered owner. We can tow the car from the storage lot when it is released.",
        "source": {
          "label": "City of Oakland towed vehicles",
          "url": "https://www.oaklandca.gov/Public-Safety-Streets/Parking-Vehicles/Towed-Vehicles"
        }
      },
      {
        "title": "Street sweeping means the whole posted window",
        "body": "In Oakland you cannot park during any part of the posted street sweeping period, even after the sweeper has gone by, since it may come back. If sweeping is cancelled, the city says parking enforcement is told and does not cite.",
        "source": {
          "label": "City of Oakland parking FAQs",
          "url": "https://www.oaklandca.gov/Public-Safety-Streets/Parking-Vehicles/Parking-FAQs"
        }
      },
      {
        "title": "Stalled on the freeway or the Bay Bridge",
        "body": "Dial 511 and say \"Freeway Assist\" if you are stuck and it is not an emergency. On the freeways, a Freeway Service Patrol truck may come during its service hours and help for free, but it only moves the car as far as a safe spot nearby. On the bridges and in the tunnels, the response comes from Caltrans. In both cases you still need a tow to a repair shop afterward, and that is the part we do.",
        "source": {
          "label": "511 Freeway Assist",
          "url": "https://511.org/511phone/assist"
        }
      }
    ],
    commonScenarios: [
      "Truck breakdowns on I-880 near the port and the Coliseum",
      "Cars that will not start in downtown and Uptown garages",
      "Stalls on Highway 24 before the tunnel",
      "Collision tows to body shops along International Boulevard",
      "Cars that have slid off narrow roads in the hills",
      "Rental and travelers' cars failing near the airport"
    ],
    responseNote: "Oakland is covered from our San Leandro yard at the city's southern edge. Response time usually starts at about 15 minutes in East Oakland and near the airport and can be shorter when a truck is already on I-880. Downtown, North Oakland and the hills take longer, and heavy wreckers take longer to send than flatbeds. Dispatch tells you the estimate on the phone before you decide, and it is not a guarantee.",
    faqs: [
      {
        "q": "Can you tow a loaded container chassis out of the port area?",
        "a": "Yes. Give us the gross weight, whether the container is loaded and where it needs to go. If it is inside a terminal gate, the terminal will have its own entry rules, so let us know who we should check in with."
      },
      {
        "q": "How do you get a heavy truck across Oakland if it cannot go on 580?",
        "a": "By I-880 and the city's truck routes. The 9,000 pound limit on 580 applies to the vehicle being moved as well, so the route is set before we hook up."
      },
      {
        "q": "Do you come up into the Oakland hills?",
        "a": "Yes. Tell us the street and whether the road is narrow or the driveway steep. On some hill roads a smaller truck goes first to bring the car down to a wider street."
      },
      {
        "q": "Will you tow from the Oakland airport parking lots?",
        "a": "Yes. Give us the lot name and row. If the car is in a structure, tell us the level so we can plan how to bring it out."
      },
      {
        "q": "Do you serve Alameda, Emeryville and Piedmont?",
        "a": "Yes, all three. For Alameda, tell us which tube or bridge is closest to you so the driver takes the right crossing."
      },
      {
        "q": "My car was stolen and the police found it. Can you bring it home?",
        "a": "Yes, after you have the release form from Oakland Police Records. Recovered cars often have ignition or steering damage, so we send a flatbed."
      }
    ],
    primaryKeyword: "oakland towing",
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
    heroKicker: "Covered from our Hayward yard on Whipple Road",
    metaTitle: "Fremont Towing | 24/7 Flatbed, EV and Truck Towing | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and heavy trucks in Fremont from our Hayward yard near the Union City line. I-880, I-680, Warm Springs and Niles. Call for a quote.",
    h1: "Fremont Towing on 880, 680 and Everywhere Between",
    heroSubhead: "Flatbeds for cars and EVs and wreckers for commercial trucks across Fremont, sent from the yard just up I-880.",
    localIntro: "Fremont is large and spread out, with I-880 on its west side, I-680 along the hills and Mission Boulevard, Mowry Avenue and Auto Mall Parkway crossing between them. Heavy Haulers covers it from 2454 Whipple Road in Hayward, at the Union City line, a few exits north of Fremont on I-880. The city has a great many electric cars and a busy industrial south end, so our Fremont work is split between flatbed tows for EVs and wrecker jobs for trucks. Tell dispatch which you have and where it is headed.",
    neighborhoodIntro: "We tow in every Fremont district: Centerville, Niles, Irvington, Mission San Jose, Warm Springs, Ardenwood and the industrial area around Auto Mall Parkway and Fremont Boulevard. Newark and Union City sit between Fremont and our yard and are covered as well.",
    confidencePoints: [
      {
        "title": "A yard on the Fremont side of Hayward",
        "body": "Whipple Road meets I-880 at the Union City line, so our trucks are already pointed toward Fremont when they leave."
      },
      {
        "title": "Plenty of EV experience",
        "body": "Dispatch asks for the make and model and whether the car will go into tow or transport mode, then sends a flatbed set up for it."
      },
      {
        "title": "Heavy trucks handled too",
        "body": "For the warehouses and plants in south Fremont we send medium and heavy wreckers, chosen by the weight you give us."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Teslas and other electric cars from homes, office lots and charging sites all over Fremont, carried flat to a service center, body shop or your garage.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars, SUVs and pickups from the Fremont Hub lot, a cul de sac in Mission San Jose or the shoulder of Mission Boulevard.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Medium duty towing",
        "body": "Delivery vans, box trucks, utility trucks and shuttles serving the business parks in Warm Springs and Ardenwood.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers on 880 and 680, car haulers and loaded freight trucks around the industrial south end.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts, loaders and construction machinery hauled by lowboy between plants, yards and job sites.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Fremont limits heavy trucks to its designated truck routes and publishes both a truck route map and the enforcement rules through the police Traffic Unit. For a breakdown at a plant or warehouse in the south end, tell dispatch the weight, the load and the dock or gate, and we will bring the wrecker in and take the truck out along the permitted streets.",
    localGuide: [
      {
        "title": "Fremont's 72 hour rule has a distance",
        "body": "The City Council tightened the parking rules in late 2024. A vehicle that has been in the same place for 72 hours must move at least 1,000 feet and may not come back to the same spot for 24 hours, and it can be cited or towed if it has not moved within 36 hours of a city warning. Oversized vehicles more than 22 feet long, or more than 6 feet wide and 7 feet high, may not park on a public street within 100 feet of a residential property line. A car that does not run cannot satisfy the 1,000 foot rule by being pushed, so it needs a tow.",
        "source": {
          "label": "City of Fremont bulletin, November 2024",
          "url": "https://content.govdelivery.com/accounts/CAFREMONT/bulletins/3c1ebf5"
        }
      },
      {
        "title": "Tow hearings and releases in Fremont",
        "body": "Fremont Police take tow hearing requests on a dedicated line, (510) 790-6899, or through a form on the department's website. The department notes that you do not need a vehicle release if the car was stolen and recovered or was towed after a collision; if you are not sure, call Records first. The station is at 2000 Stevenson Boulevard. When the car is cleared, we can tow it from the storage yard.",
        "source": {
          "label": "Fremont Police tow hearings",
          "url": "https://www.fremontpolice.gov/about-us/patrol-division/traffic-unit/vehicle-impound-hearing-or-tow-hearing"
        }
      },
      {
        "title": "Heavy trucks belong on the truck routes",
        "body": "Heavy trucks in Fremont are restricted to the city's truck traffic routes, with limited allowance to leave a route for a pickup or delivery. The police Traffic Unit posts the route map and the enforcement rules. The same streets are the ones we use to tow a heavy vehicle through town.",
        "source": {
          "label": "Fremont Police truck routes",
          "url": "https://www.fremontpolice.gov/about-us/patrol-division/traffic-unit/truck-routes-and-enforcement-regulations"
        }
      },
      {
        "title": "Express lanes on 880 and 680",
        "body": "The I-880 express lanes start at Dixon Landing Road and run north through Fremont, and the I-680 Sunol express lanes run between Auto Mall Parkway and Highway 84 northbound. Both operate Monday through Friday from 5 a.m. to 8 p.m. and are open to all drivers free outside those hours. If your car starts to fail in one, work your way to the right shoulder while you still can.",
        "source": {
          "label": "Bay Area FasTrak, I-880 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-i-880.shtml"
        }
      },
      {
        "title": "Cars left at Fremont and Warm Springs BART",
        "body": "BART does not let a car stay more than 24 hours in its lots except on weekends or with reserved multi day parking, and its parking facilities are closed to vehicles over 19 feet long, 6.5 feet wide or 3 tons. If you return to the station and the car is dead, call before it becomes an overstay.",
        "source": {
          "label": "BART parking rules",
          "url": "https://www.bart.gov/siteinfo/parking"
        }
      }
    ],
    commonScenarios: [
      "Electric cars that will not power on at home",
      "Breakdowns on I-880 near Mowry Avenue and Auto Mall Parkway",
      "Stalls on the I-680 grade by Mission San Jose",
      "Freight trucks down in the Warm Springs industrial area",
      "Cars that will not start at the BART stations",
      "Tows to service centers and body shops along Fremont Boulevard"
    ],
    responseNote: "Fremont is served from our Hayward yard on Whipple Road. Response time usually starts at about 15 minutes for north Fremont, Centerville and Ardenwood and can be less when a truck is already on I-880. Warm Springs, Mission San Jose and Niles Canyon are a longer drive, and heavy duty jobs take longer to set up. Dispatch gives you the estimate before you agree to the tow. It is not a guarantee.",
    faqs: [
      {
        "q": "Can you take my Tesla to the Fremont service center?",
        "a": "Yes. Tell us which location has your appointment and whether the car can be put in transport mode. If the screen is dead, say so and the driver will come ready for that."
      },
      {
        "q": "My car has been parked broken for two days. Is pushing it down the block enough?",
        "a": "No. Fremont's rule asks for a move of at least 1,000 feet after 72 hours, with no return to the same spot for 24 hours. Towing it to a shop or onto private property solves it."
      },
      {
        "q": "Do you tow in Niles Canyon?",
        "a": "Yes. Highway 84 through the canyon is narrow with few turnouts, so tell us which direction you were going and the last landmark you passed."
      },
      {
        "q": "Can you pick up a truck from a plant in south Fremont?",
        "a": "Yes. Give us the gate, the contact at the site and the truck's weight. If the site needs a driver's name ahead of time, dispatch can provide it."
      },
      {
        "q": "Do you cover Newark and Union City?",
        "a": "Yes. Both are between Fremont and our Hayward yard, so they are among the quickest calls for us."
      },
      {
        "q": "Who do I call about a hearing for a Fremont Police tow?",
        "a": "The department's tow hearing line at (510) 790-6899. We are not part of that process, but we can move the car once it is released."
      }
    ],
    primaryKeyword: "fremont towing",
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
    testimonials: [
      { name: "Aaron T.", neighborhood: "Warm Springs", vehicle: "Tesla Model 3", quote: "They beat the ETA I got from two other companies. Flatbed operator was a pro." },
      { name: "Helena M.", neighborhood: "Ardenwood", vehicle: "Honda Pilot", quote: "Transmission failure on 880 — dispatcher stayed calm when I was not." },
      { name: "Devon K.", neighborhood: "Niles", vehicle: "Sprinter van", quote: "Tight historic street — they still got me out without drama." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("berkeley", "Berkeley"),
    heroKicker: "Covered from San Leandro, up I-880 and I-80",
    metaTitle: "Berkeley Towing | 24/7 Flatbed and Tow Trucks | Heavy Haulers",
    metaDescription: "Towing in Berkeley from Heavy Haulers. Flatbeds for cars and EVs, wreckers for vans and trucks, in the flats, downtown, near campus and in the hills. Call for a quote.",
    h1: "Towing in Berkeley, Flatlands to Grizzly Peak",
    heroSubhead: "Help for cars, EVs, vans and trucks in Berkeley, with drivers who are used to permit streets, low garages and narrow hill roads.",
    localIntro: "Berkeley asks a lot of a tow truck. West Berkeley has warehouses and the I-80 frontage, the middle of town has permit parking and garages with low ceilings, and the hills have roads barely wide enough for two cars to pass. Heavy Haulers serves Berkeley from our yard at 14305 Washington Avenue in San Leandro, coming up I-880 and I-80. When you call, tell dispatch the street, the vehicle and where it is going, and mention anything unusual about access. That lets us send the right size of truck the first time.",
    neighborhoodIntro: "We cover all of Berkeley, including downtown, Southside and Northside around the university, Elmwood, Claremont, the Gourmet Ghetto, Thousand Oaks, West Berkeley and the hills, along with Albany, Kensington and El Cerrito just north.",
    confidencePoints: [
      {
        "title": "Right sized trucks",
        "body": "A full size flatbed does not fit every Berkeley street. Dispatch asks about width and grade so the driver arrives with a truck that can turn around."
      },
      {
        "title": "Patient loading",
        "body": "Bike lanes, bus stops and parked cars are part of nearly every Berkeley pickup, and our drivers set up with cones and take the time to load cleanly."
      },
      {
        "title": "Reachable at any hour",
        "body": "The East Bay line goes to a live dispatcher day and night, including during finals week and game days."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars, hybrids and all wheel drive cars are the bulk of our Berkeley tows. They ride on the deck, strapped at the wheels, to the dealer or independent shop you name.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and small trucks from a permit block near campus, a lot on Fourth Street or the University Avenue ramp to I-80.",
        "imageId": "light_suv_tree_lined"
      },
      {
        "title": "Hill and narrow street recovery",
        "body": "Cars stuck on steep driveways or off the edge of a hill road, pulled back with a winch and brought down to a street where they can be loaded.",
        "imageId": "light_hillside_recovery"
      },
      {
        "title": "Medium duty towing",
        "body": "Delivery vans, box trucks and contractor rigs that work West Berkeley, the shopping streets and the campus edge.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Buses, motorhomes and tractor trailers on I-80 and the truck routes, sent with a wrecker matched to the weight.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    commercialIntro: "Berkeley expects heavy commercial vehicles of seven tons or more to stay on its truck routes, which include San Pablo Avenue, Ashby Avenue, University Avenue and Gilman Street between I-80 and San Pablo. A heavy commercial vehicle also cannot sit on any street for more than an hour between 2 and 5 a.m. If one of your trucks goes down here, call with the weight and location, and we will move it by a legal route before the overnight limit applies.",
    localGuide: [
      {
        "title": "72 hours, and at least a car length",
        "body": "Leaving a car in one spot on a Berkeley street for more than 72 hours is illegal, and the city tells drivers to move it at least one car length to avoid a citation. In two hour residential permit areas, a car without the permit has to leave the block face every two hours. A car that does not run cannot do either, so it needs to go to a shop or a driveway.",
        "source": {
          "label": "City of Berkeley street parking restrictions",
          "url": "https://berkeleyca.gov/city-services/parking/street-parking-restrictions"
        }
      },
      {
        "title": "If your car was towed in Berkeley",
        "body": "First fix whatever led to the tow, such as expired registration or unpaid tickets, then get a release form from the Berkeley Police Records Bureau at 2100 Martin Luther King Jr. Way. To contest the tow, call the Traffic Bureau at (510) 981-5980. The city says hearings are not held on the day of the tow, and its claim instructions give you 10 days from the date on the stored vehicle notice to ask for one. If the released car does not run, we can tow it from the yard.",
        "source": {
          "label": "City of Berkeley towed vehicles",
          "url": "https://berkeleyca.gov/city-services/report-pay/towed-vehicles"
        }
      },
      {
        "title": "Red curbs in the hills are for fire trucks",
        "body": "Some streets in the Berkeley hills have red curbs or no parking signs because the road is too narrow for a fire engine to get past parked cars. If your car breaks down in one of those stretches, it should be moved promptly. Tell us it is a narrow hill street so we send a truck that fits.",
        "source": {
          "label": "City of Berkeley street parking restrictions",
          "url": "https://berkeleyca.gov/city-services/parking/street-parking-restrictions"
        }
      },
      {
        "title": "City garage clearances",
        "body": "The Center Street Garage and the Oxford Garage each list an entry clearance of 7 feet. The Telegraph Channing Garage lists 6 feet 6 inches. A flatbed is taller than that, so when a car will not start inside, give us the garage and the level and we will plan how to get it out to the street.",
        "source": {
          "label": "City of Berkeley parking garages and lots",
          "url": "https://berkeleyca.gov/city-services/parking/parking-garages-and-lots"
        }
      },
      {
        "title": "Truck routes and oversized loads",
        "body": "Heavy commercial vehicles of seven tons or more are to use the designated truck routes as far as possible toward their destination. Oversized vehicles need a city permit, applied for at least three business days before travel, and the city suggests calling Traffic Engineering at (510) 981-7010 about difficult routes in the hills.",
        "source": {
          "label": "City of Berkeley heavy truck restrictions",
          "url": "https://berkeleyca.gov/city-services/getting-around/heavy-truck-restrictions"
        }
      }
    ],
    commonScenarios: [
      "Cars that will not start on permit parking blocks",
      "Vehicles stuck in the Center Street and Telegraph garages",
      "Breakdowns on I-80 near University Avenue and Gilman Street",
      "Cars off the road or stuck on driveways in the hills",
      "Students' cars that have sat too long to start",
      "Delivery trucks down in West Berkeley"
    ],
    responseNote: "Berkeley is one of the longer runs from our San Leandro yard, up I-880 and I-80 past Oakland. Response time starts at about 15 minutes when a truck is already working in Oakland or along I-80; coming from the yard, or at commute time, it takes longer, and the hills add more. Dispatch gives you an honest estimate on the call. It is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "Can a tow truck fit on my narrow street in the Berkeley hills?",
        "a": "Usually, if we know ahead of time. Tell dispatch the street and how tight it is. We may send a smaller truck to bring the car to a wider road and load it there."
      },
      {
        "q": "My car is stuck in the Telegraph Channing Garage. How does that work?",
        "a": "That garage lists a 6 foot 6 inch clearance, which is too low for a flatbed. Tell us the level and whether the car rolls, and we will plan how to bring it out and load it on the street."
      },
      {
        "q": "I have a permit sticker. Can my broken car stay on the street until the part arrives?",
        "a": "Only up to 72 hours in one spot. The permit covers the two hour limit, not the 72 hour rule. A short tow to the shop or a driveway avoids a ticket."
      },
      {
        "q": "Do you tow from UC Berkeley lots?",
        "a": "Yes. Give us the lot or structure name. Campus parking has its own enforcement, so it helps if you can meet the driver."
      },
      {
        "q": "Do you go to Albany and El Cerrito?",
        "a": "Yes. They are covered along with Berkeley and Kensington."
      },
      {
        "q": "Can you move a contractor's truck off my street before 2 a.m.?",
        "a": "Yes. Heavy commercial vehicles cannot park on Berkeley streets for more than an hour between 2 and 5 a.m., so call as early in the evening as you can."
      }
    ],
    primaryKeyword: "berkeley towing",
    images: { hero: img("light_hillside_recovery"), services: [img("light_rivian_ev"), img("light_suv_tree_lined"), img("light_luxury_flatbed")], finalCta: img("light_suv_highway") },
    relatedCities: [
      { slug: "oakland", anchorBlurb: "880 & Jack London" },
      { slug: "hayward", anchorBlurb: "Mission & San Mateo Bridge" },
      { slug: "san-leandro", anchorBlurb: "Marina & 880" },
      { slug: "san-francisco", anchorBlurb: "Bay Bridge toward SF" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
      { slug: "pleasanton", anchorBlurb: "680 & Stoneridge" },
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
    heroKicker: "Covered from Hayward, over the hill on I-580",
    metaTitle: "Pleasanton Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "Towing in Pleasanton from Heavy Haulers. Cars, EVs, vans and trucks on I-580, I-680 and around Hacienda and downtown. Call for a quote and an honest time estimate.",
    h1: "Pleasanton Towing at the 580 and 680 Interchange",
    heroSubhead: "Flatbed and wrecker service in Pleasanton for drivers, businesses and fleets, with trucks running the Tri-Valley from our Hayward yard.",
    localIntro: "Pleasanton sits where I-580 and I-680 cross, which makes it one of the busiest interchanges in the East Bay and a regular spot for breakdowns. Heavy Haulers serves the city from 2454 Whipple Road in Hayward. Our trucks reach the Tri-Valley over the Dublin grade on 580 or through Niles Canyon and Sunol on 84 and 680, whichever is moving. Callers here are mostly commuters, families and the companies in Hacienda, and most jobs are flatbed tows to a shop. Tell dispatch where you are and where the vehicle should go.",
    neighborhoodIntro: "We tow throughout Pleasanton: downtown and Main Street, Hacienda, Stoneridge, Ruby Hill, Vintage Hills, Birdland, Pleasanton Meadows and the fairgrounds area, as well as Dublin across the freeway and Sunol to the south.",
    confidencePoints: [
      {
        "title": "Two ways in",
        "body": "With routes over 580 and up 680, the driver can pick whichever approach is not backed up, and dispatch tells you which way the truck is coming."
      },
      {
        "title": "A flatbed for most calls",
        "body": "Family SUVs, electric cars and anything with all wheel drive go on the deck, the standard choice for Pleasanton."
      },
      {
        "title": "The estimate is honest",
        "body": "We tell you where the truck is starting from, so the time you hear on the phone reflects the real drive."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars and SUVs from homes in Ruby Hill and Vintage Hills, the Stoneridge mall lots and office garages in Hacienda, moved flat and tied at the wheels.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and pickups from Main Street, the fairgrounds lots on event days or the shoulder of 680 near Bernal Avenue.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Medium duty towing",
        "body": "Service vans, box trucks and company shuttles that work the business parks along Hopyard Road and Owens Drive.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Trucks, buses and motorhomes at the 580 and 680 interchange and on the Sunol grade, sent with a wrecker for the weight.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Trailer and equipment moves",
        "body": "Horse trailers, travel trailers and small machinery, including units headed to and from the fairgrounds.",
        "imageId": "heavy_cat_dozer_golden_hour"
      }
    ],
    commercialIntro: "For companies in Hacienda and along the freeway corridors, we tow service fleets, shuttles and delivery trucks. If a truck fails on 580 or 680 during commute hours, traffic stacks up fast, so call early and give the direction of travel and the nearest exit. With the weight and the load in hand, dispatch sends a wrecker that can clear it in one visit.",
    localGuide: [
      {
        "title": "Getting a release from Pleasanton Police",
        "body": "For an impounded or stored vehicle, the registered or legal owner goes to the Pleasanton Police Department with a valid driver's license and current proof of registration, and pays the city's release fee. The Records office is open Monday through Friday from 8:30 a.m. to 5:30 p.m., and questions go to the Records Unit at (925) 931-5125. After that the tow yard can release the car, and we can tow it out if it will not drive.",
        "source": {
          "label": "Pleasanton Police records",
          "url": "https://www.cityofpleasantonca.gov/our-government/police/records-dispatch/"
        }
      },
      {
        "title": "Asking for a hearing",
        "body": "Pleasanton Police policy follows state law: you can request a hearing on a storage or impound in person, in writing or by phone within 10 days of the date on the notice, and the hearing is to be held within 48 hours of the request, not counting weekends and holidays. The officer who ordered the tow does not run the hearing.",
        "source": {
          "label": "Pleasanton Police policy manual",
          "url": "https://www.cityofpleasantonca.gov/assets/our-government/police/pleasanton-police-department-policy.pdf"
        }
      },
      {
        "title": "Orange cards and the 72 hour rule",
        "body": "When officers suspect a car has been parked more than 72 hours, department policy is to mark a tire and leave an orange warning card, and to make a good faith effort to notify the owner at least 24 hours before it is removed. If you find an orange card on a car that does not run, that is the time to have it moved.",
        "source": {
          "label": "Pleasanton Police policy manual",
          "url": "https://www.cityofpleasantonca.gov/assets/our-government/police/pleasanton-police-department-policy.pdf"
        }
      },
      {
        "title": "The I-580 express lanes",
        "body": "Eastbound express lanes on I-580 begin at Hacienda Drive in Pleasanton and run 11 miles to Greenville Road in Livermore; westbound they run 14 miles from Greenville Road to the San Ramon Road and Foothill Road exit. They operate Monday through Friday from 5 a.m. to 8 p.m. and are free to all drivers at other times.",
        "source": {
          "label": "Bay Area FasTrak, I-580 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-i-580.shtml"
        }
      },
      {
        "title": "Parking at Dublin/Pleasanton BART",
        "body": "The station at 5801 Owens Drive has more than one parking operator. BART runs the surface lots on the Pleasanton side and the garage on the Dublin side, while the large surface lot on the Dublin side is privately run and charges seven days a week. Rules and tow policies differ between them, so tell us which lot the car is in.",
        "source": {
          "label": "BART Dublin/Pleasanton station",
          "url": "https://www.bart.gov/stations/dubl"
        }
      }
    ],
    commonScenarios: [
      "Breakdowns at the 580 and 680 interchange",
      "Overheating on the Sunol grade in summer",
      "Cars that will not start in Hacienda office lots",
      "Dead batteries at the Stoneridge mall",
      "Trailers and RVs in trouble near the fairgrounds",
      "Cars left at the BART station that will not start"
    ],
    responseNote: "Pleasanton is on the other side of the hills from our Hayward yard. Response time starts at about 15 minutes when one of our trucks is already in the Tri-Valley; when the truck has to come over from Hayward, or when 580 is jammed, expect longer. Dispatch tells you where the truck is coming from and gives you an estimate. It is not a guarantee.",
    faqs: [
      {
        "q": "I broke down right at the 580 and 680 interchange. What should I tell you?",
        "a": "Which freeway you were on, which direction, and which ramp or connector you are on or near. The interchange has several levels, and that detail gets the truck to you without a second loop."
      },
      {
        "q": "Do you tow horse trailers or RVs from the fairgrounds?",
        "a": "Yes. Tell us the length and weight and whether animals are aboard. Event staff may direct which gate the truck uses."
      },
      {
        "q": "Which BART lot is my car in if I parked on the Dublin side?",
        "a": "Either the BART garage or the privately operated surface lot. Check the signs where you parked and tell us which, since the two have different rules."
      },
      {
        "q": "Do you serve Dublin and Sunol as well?",
        "a": "Yes. Dublin is across 580 and Sunol is down 680; both are part of the same coverage."
      },
      {
        "q": "Can you take my car from Pleasanton to a dealer in Fremont or Walnut Creek?",
        "a": "Yes. Longer tows are common here because many brands have their nearest dealer in another city. Give us the address for the quote."
      },
      {
        "q": "There is an orange card on my car. How long do I have?",
        "a": "The card is a warning that the car appears to have been parked over 72 hours. Police policy is to give at least 24 hours of notice before removal, so arrange the move right away."
      }
    ],
    primaryKeyword: "pleasanton towing",
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "livermore", anchorBlurb: "Wineries & Altamont Pass wind" },
      { slug: "fremont", anchorBlurb: "880 south toward Auto Mall" },
      { slug: "hayward", anchorBlurb: "Mission & 92" },
      { slug: "oakland", anchorBlurb: "East Bay hub" },
      { slug: "san-jose", anchorBlurb: "South on 680 to 101" },
      { slug: "concord", anchorBlurb: "680 north toward Contra Costa" },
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
    heroKicker: "The eastern end of our Alameda County coverage",
    metaTitle: "Livermore Towing | 24/7 Car and Heavy Truck Towing | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, RVs and heavy trucks in Livermore and on I-580 toward the Altamont Pass. Dispatch is live 24 hours. Call for a quote and a real time estimate.",
    h1: "Livermore Towing, From Downtown to the Altamont",
    heroSubhead: "Tow trucks for cars, pickups, RVs and big rigs in Livermore and along I-580, dispatched by people who will tell you how far away the truck really is.",
    localIntro: "Livermore is the last city on I-580 before the Altamont Pass, and it sees every kind of vehicle: commuters heading to and from the Central Valley, freight trucks on the pass, ranch pickups and trailers on the country roads, and weekend traffic to the wineries south of town. Heavy Haulers covers Livermore as part of our Alameda County service, managed from our Hayward yard at 2454 Whipple Road. It is the farthest city from that yard, so we are direct about timing. Call with your location and vehicle, and dispatch will tell you which truck is closest and when it can be there.",
    neighborhoodIntro: "We tow across Livermore, including downtown and First Street, Springtown, Sunset, the south side and the vineyards along Tesla Road, the airport area, and the business parks near Vasco Road and Greenville Road, plus the I-580 corridor through town.",
    confidencePoints: [
      {
        "title": "Straight talk about distance",
        "body": "Livermore is a long way from Hayward. Dispatch tells you where the truck is coming from, so you can decide with real information."
      },
      {
        "title": "Ready for big vehicles",
        "body": "Trucks and RVs fail on the climb to the Altamont, and we send medium and heavy wreckers for them, not just flatbeds."
      },
      {
        "title": "Someone answers all night",
        "body": "A dispatcher picks up at any hour, including the early morning commute from the valley."
      }
    ],
    serviceHighlights: [
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers, tankers and loaded freight trucks on I-580 and the roads around the Altamont Pass, including trucks that have overheated on the climb.",
        "imageId": "heavy_semi_box_trailer",
        "featured": true
      },
      {
        "title": "Flatbed and EV towing",
        "body": "Cars, crossovers and electric vehicles from neighborhoods all over Livermore, loaded flat and delivered to the shop or dealer you choose.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Light duty towing",
        "body": "Sedans and pickups from First Street, the outlets off El Charro Road or a gravel shoulder out by the vineyards.",
        "imageId": "light_suv_mountain"
      },
      {
        "title": "Medium duty and RV towing",
        "body": "Motorhomes, box trucks, work trucks and trailers, common on 580 on Friday and Sunday afternoons.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Equipment transport",
        "body": "Tractors, loaders and construction machinery moved by lowboy between ranches, vineyards, yards and job sites.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Freight carriers and owner operators call us when a truck goes down on I-580 near Livermore or on the pass. Tell dispatch the gross weight, the cargo, whether it is placarded and whether the truck is in a lane or on the shoulder. A loaded truck that has overheated or lost a driveline needs a heavy wrecker from the start, and saying so on the first call saves a second trip.",
    localGuide: [
      {
        "title": "How Livermore handles cars parked too long",
        "body": "Livermore Police mark a vehicle as abandoned or stored when someone complains that it has been on the street longer than 72 hours and an officer sees the signs: cobwebs, leaves around the tires, low tires or missing parts. It does not matter that the car is registered and parked in front of the owner's home. An orange courtesy notice goes on the vehicle, the owner usually gets 72 hours to move it, and the officer comes back no sooner than three days later. If it has not been driven or moved, it may be towed and cited.",
        "source": {
          "label": "Livermore Police abandoned vehicles",
          "url": "https://police.livermoreca.gov/about-us/traffic/abandoned-vehicles"
        }
      },
      {
        "title": "Claiming a car after that kind of tow",
        "body": "To claim a vehicle towed as abandoned or stored, you pay a release fee at the Livermore Police Department and show identification as the registered owner. If the registration has expired, it has to be brought current with DMV first. You then take the release to the tow company and pay its charges, which can be higher for indoor storage or for pickups after 5 p.m. or on weekends. The police lobby is at 1110 S. Livermore Avenue. We can tow the car home or to a shop once it is released.",
        "source": {
          "label": "Livermore Police abandoned vehicles",
          "url": "https://police.livermoreca.gov/about-us/traffic/abandoned-vehicles"
        }
      },
      {
        "title": "Express lanes end at Greenville Road",
        "body": "The I-580 express lanes run through Livermore and stop at Greenville Road, just before the climb to the Altamont. They operate Monday through Friday from 5 a.m. to 8 p.m. in both directions and are free to all vehicles outside those hours. East of Greenville the freeway narrows to regular lanes with heavy truck traffic.",
        "source": {
          "label": "Bay Area FasTrak, I-580 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-i-580.shtml"
        }
      },
      {
        "title": "Freeway help and its limits",
        "body": "For a breakdown on 580 that is not an emergency, dial 511 and say \"Freeway Assist\". During Freeway Service Patrol hours, weekdays 5:30 a.m. to 7:30 p.m., a patrol truck may help for free and will tow a car that cannot be restarted off the freeway to a safe location. Outside those hours, 511 says help may come through the CHP rotation at standard rates. Neither takes you to the shop you choose, so the second leg is usually a call to a tow company.",
        "source": {
          "label": "511 Freeway Assist",
          "url": "https://511.org/511phone/assist"
        }
      }
    ],
    commonScenarios: [
      "Trucks and RVs overheating on the climb toward the Altamont",
      "Commuter breakdowns on I-580 near Vasco Road and Isabel Avenue",
      "Cars that will not start at the outlets",
      "Pickups and trailers stuck on soft shoulders near the vineyards",
      "Vehicles tagged with an orange notice that do not run",
      "Long distance tows to shops in the Tri-Valley and the Central Valley"
    ],
    responseNote: "Livermore is the farthest city from our Hayward yard, at the far end of I-580 in Alameda County. Response time starts at about 15 minutes only when a truck is already in the Tri-Valley; when it has to come from Hayward, plan on a good deal longer, especially in the afternoon commute. Dispatch tells you which it is before you agree to anything, and the time you are given is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "My truck overheated on the Altamont. Can you come out that far?",
        "a": "Yes. We tow on I-580 through Livermore and onto the pass. Tell us which side of Greenville Road you are on, the direction of travel and what the truck weighs."
      },
      {
        "q": "How long will it take a tow truck to reach Livermore?",
        "a": "It depends on where our nearest truck is. If one is already in the Tri-Valley it can be around 15 minutes. From Hayward it is a longer drive. Dispatch will tell you the actual situation when you call."
      },
      {
        "q": "Do you tow from the wineries on Tesla Road and Mines Road?",
        "a": "Yes. Give us the winery name or the nearest address marker. If the vehicle is off the pavement, tell us what kind of ground it is on."
      },
      {
        "q": "Can you tow a motorhome?",
        "a": "Yes. Tell us the length, whether it is gas or diesel and whether it is towing a car behind it. Motorhomes need a medium or heavy wrecker."
      },
      {
        "q": "My car got an orange notice from Livermore Police but it does not run. What now?",
        "a": "Have it moved off the street before the officer returns. We can take it to a repair shop or onto your driveway."
      },
      {
        "q": "Can you take a vehicle from Livermore to Tracy or Stockton?",
        "a": "Yes. We tow over the Altamont in both directions, and our Stockton yard covers the valley side."
      }
    ],
    primaryKeyword: "livermore towing",
    images: { hero: img("light_suv_mountain"), services: [img("light_suv_highway"), img("light_rivian_ev"), img("medium_commercial_truck_recovery")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "pleasanton", anchorBlurb: "680 & Stoneridge" },
      { slug: "hayward", anchorBlurb: "880 toward the Bay" },
      { slug: "fremont", anchorBlurb: "Auto Mall & 880" },
      { slug: "oakland", anchorBlurb: "Port & 880" },
      { slug: "stockton", anchorBlurb: "Central Valley connector" },
      { slug: "antioch", anchorBlurb: "CA-4 east corridor" },
    ],
    testimonials: [
      { name: "Greg F.", neighborhood: "South Livermore", vehicle: "Freightliner M2", quote: "Wind was howling — they still made the load look routine." },
      { name: "Laura S.", neighborhood: "Downtown", vehicle: "VW ID.4", quote: "Winery weekend chaos — flatbed operator was patient with tourists on foot." },
      { name: "Ian C.", neighborhood: "Springtown", vehicle: "RAM 2500", quote: "Honest ETA when 580 was a mess. That earns loyalty." },
    ],
    signatureColor: "blue",
  },
];
