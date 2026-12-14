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
    heroKicker: "Covered from our San Jose yard on North Sunset Avenue",
    metaTitle: "Sunnyvale Towing | 24/7 Flatbed, EV and Truck Towing | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and trucks in Sunnyvale from our San Jose yard. Downtown, Lawrence Expressway, Moffett Park and 101, 237 and 280. Call for a quote.",
    h1: "Sunnyvale Towing for Drivers, Campuses and Fleets",
    heroSubhead: "Flatbed towing for cars and EVs, and wreckers for the vans and trucks that serve Sunnyvale's office parks and industrial streets.",
    localIntro: "Sunnyvale is laid out on a grid of wide roads: Mathilda Avenue, Lawrence Expressway, Fair Oaks and Wolfe running north to south, El Camino Real and Central Expressway running across, with 101 and 237 at the top of the city and 280 at the bottom. Heavy Haulers covers it from 50 N Sunset Avenue in San Jose, reaching Sunnyvale by 101 or by 280. Calls here come from commuters, apartment residents and the companies in Moffett Park and along Arques Avenue. Tell dispatch the nearest cross street, the vehicle and where it should go.",
    neighborhoodIntro: "We tow in all of Sunnyvale: downtown and Murphy Avenue, the Heritage District, Lakewood, Birdland, Ponderosa, Cherry Chase, Washington Park, the Peery Park and Moffett Park business areas, and the 101, 237, 85 and 280 freeway segments around the city.",
    confidencePoints: [
      {
        "title": "Two freeway approaches",
        "body": "Trucks from San Jose can come up 101 for the north side or along 280 for the south side, whichever is faster for where you are."
      },
      {
        "title": "Flatbeds for a city full of EVs",
        "body": "Electric and all wheel drive cars are loaded flat, and dispatch asks about tow mode before the driver arrives."
      },
      {
        "title": "Wreckers for the industrial side",
        "body": "Vans and trucks from the business parks get a medium or heavy wrecker picked by weight, not a guess."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars from office chargers in Moffett Park, apartment garages near downtown and driveways in Cherry Chase, taken to a service center or body shop.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and pickups from the Murphy Avenue lots, a shopping center on El Camino Real or the side of Lawrence Expressway.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Medium duty towing",
        "body": "Parcel vans, box trucks, utility trucks and employee shuttles from the streets north of Central Expressway.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Tractor trailers and buses on 101 and 237 and on the truck routes along Mathilda Avenue and Caribbean Drive.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts, lifts and construction machinery moved by lowboy to campus building sites and industrial tenants.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Sunnyvale's truck route chapter treats any vehicle over three tons gross weight as a truck and lists the streets it should use, including Mathilda Avenue from Sunnyvale Saratoga Road to Caribbean Drive, Caribbean Drive to Lawrence Expressway and Java Drive from Mathilda to Fair Oaks. If one of your trucks breaks down in Moffett Park or Peery Park, give dispatch the weight and the address and we will tow it out along those routes.",
    localGuide: [
      {
        "title": "Sunnyvale's 72 hour rule got stricter in 2026",
        "body": "Municipal Code section 10.16.120 sets the 72 hour limit for street parking. Under a city update dated June 16, 2026, a vehicle that has been parked 72 hours must move at least 1,000 feet and stay away from the same space for at least 24 hours. Enforcement began July 16, 2026, and the city says violations can bring a citation or a tow without a warning first. If your car is not running, do not count on a notice; have it moved.",
        "source": {
          "label": "Sunnyvale Public Safety, abandoned vehicles",
          "url": "https://www.sunnyvale.ca.gov/your-government/departments/public-safety/public-safety-services/abandoned-vehicle"
        }
      },
      {
        "title": "Public Safety, not a police department",
        "body": "Sunnyvale combines police and fire in its Department of Public Safety. For a vehicle the city had towed, start at headquarters, 700 All America Way, or call 408-730-7100. The lobby is open Monday through Friday from 8 a.m. to 5 p.m. and Saturday from noon to 4 p.m. Ask what documents to bring before you go. We can tow the car from the storage yard after it is released.",
        "source": {
          "label": "Sunnyvale Public Safety services",
          "url": "https://www.sunnyvale.ca.gov/your-government/departments/public-safety/public-safety-services"
        }
      },
      {
        "title": "Truck routes for vehicles over three tons",
        "body": "The city's truck route chapter defines a truck as a vehicle over three tons maximum gross weight and names the routes such vehicles should follow. Mathilda Avenue, Caribbean Drive and Java Drive are among them.",
        "source": {
          "label": "Sunnyvale Municipal Code 10.40",
          "url": "https://ecode360.com/42717296"
        }
      },
      {
        "title": "Express lanes on 237 and 101",
        "body": "The Highway 237 express lanes end at North Mathilda Avenue in Sunnyvale, and the 101 express lanes run from 237 north to Embarcadero Road. Both operate Monday through Friday from 5 a.m. to 8 p.m. and are open to all drivers free of charge at other times.",
        "source": {
          "label": "Bay Area FasTrak, SR 237 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-sr237.shtml"
        }
      },
      {
        "title": "If you break down on the freeway",
        "body": "Dial 511 and say \"Freeway Assist\". A Freeway Service Patrol truck, when on duty, will try to get you going at no charge. If it cannot, it tows the car to the nearest safe place off the freeway picked by CHP. It will not take it to your mechanic, which is the tow we provide.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    commonScenarios: [
      "Breakdowns on 101 near Mathilda Avenue and Lawrence Expressway",
      "Cars that will not start in apartment garages downtown",
      "Electric cars stranded at office chargers",
      "Vans and trucks down in Moffett Park",
      "Stalls on 237 heading toward Milpitas",
      "Vehicles that must move under the 72 hour rule but do not run"
    ],
    responseNote: "Sunnyvale is covered from our San Jose yard. Response time usually starts at about 15 minutes when a truck is already on the west side of San Jose or in Santa Clara, and can be less if one is nearby. From the yard at commute time it is longer, and the far northwest corner near Moffett Park adds a few minutes. Dispatch gives you the estimate first. It is an estimate rather than a guarantee.",
    faqs: [
      {
        "q": "Will I get a warning before Sunnyvale tows a car parked over 72 hours?",
        "a": "Not necessarily. Since July 2026 the city says warnings are not required. If the car cannot be driven 1,000 feet away, towing it off the street is the safe choice."
      },
      {
        "q": "Can you tow from the garages at the downtown Sunnyvale apartments?",
        "a": "Yes. Give us the building, the level and the posted clearance at the entrance, and we will plan how to bring the car out to the street for loading."
      },
      {
        "q": "Do you pick up at Moffett Park offices after hours?",
        "a": "Yes. Dispatch runs all night. Let building security know, and tell us if the lot is gated."
      },
      {
        "q": "Can you tow a truck that is heavier than three tons through Sunnyvale?",
        "a": "Yes. We use the city's truck routes, such as Mathilda Avenue and Caribbean Drive, to bring it out."
      },
      {
        "q": "Where will you take my car?",
        "a": "To any shop, dealer or address you name. Many Sunnyvale tows go to service centers in Santa Clara, San Jose or Fremont, and the quote covers the distance."
      },
      {
        "q": "Who do I contact about a car the city towed?",
        "a": "The Sunnyvale Department of Public Safety at 408-730-7100. Once they release it, call us if it needs a tow from the yard."
      }
    ],
    primaryKeyword: "sunnyvale towing",
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "mountain-view", anchorBlurb: "Shoreline & Castro St" },
      { slug: "santa-clara", anchorBlurb: "Central Expressway & Levi's" },
      { slug: "san-jose", anchorBlurb: "Downtown & SJC" },
      { slug: "cupertino", anchorBlurb: "Stevens Creek & 280" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880" },
      { slug: "palo-alto", anchorBlurb: "Sand Hill & Stanford" },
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
    heroKicker: "Covered from our Redwood City yard, down 101",
    metaTitle: "Mountain View Towing | 24/7 Flatbed and Tow Trucks | Heavy Haulers",
    metaDescription: "Towing in Mountain View from Heavy Haulers. Flatbeds for cars and EVs, wreckers for vans, RVs and trucks, downtown, in North Bayshore and on 101, 85 and 237. Call for a quote.",
    h1: "Mountain View Towing Along 101, 85 and 237",
    heroSubhead: "Cars, EVs, shuttles, RVs and work trucks towed in Mountain View at any hour, with a flatbed as the starting point for most jobs.",
    localIntro: "Three freeways meet in Mountain View: 101 along the bay side, 85 cutting south and 237 heading east toward Milpitas. Between them are Castro Street and the downtown transit center, the tech campuses of North Bayshore, and long residential streets on either side of El Camino Real. Heavy Haulers covers Mountain View from 1320 Marshall Street in Redwood City, straight down 101. When you call, dispatch asks for the location, the vehicle and the destination, then sends a flatbed or wrecker to fit.",
    neighborhoodIntro: "We tow throughout Mountain View: downtown and Old Mountain View, Shoreline West, Monta Loma, Rex Manor, Cuesta Park, Waverly Park, Whisman and North Bayshore, and in Los Altos next door. We also cover the 101, 85 and 237 freeway segments in and around the city.",
    confidencePoints: [
      {
        "title": "One freeway, no detours",
        "body": "From Redwood City our trucks stay on 101 until the Mountain View exits, which keeps the drive predictable outside the worst of the commute."
      },
      {
        "title": "Sized for what is on the street",
        "body": "Mountain View calls include compact EVs, campus shuttles and motorhomes, and dispatch picks the truck after asking the length and weight."
      },
      {
        "title": "A clear quote first",
        "body": "Price and time estimate come from dispatch before the truck is sent, covering the whole trip."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric and hybrid cars from apartment garages near San Antonio Road, home chargers in Cuesta Park and campus lots in North Bayshore, carried flat.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and SUVs from a Castro Street lot, the Caltrain and light rail station or the shoulder of Central Expressway.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "RV and oversized vehicle towing",
        "body": "Motorhomes, trailers and other large vehicles that have to be moved off a street or taken in for repair, towed with a medium or heavy wrecker.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Medium duty towing",
        "body": "Employee shuttles, delivery vans and service trucks working the campuses along Shoreline Boulevard and Middlefield Road.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Buses and tractor trailers on 101 and 237, with the wrecker chosen by gross weight.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    commercialIntro: "Shuttle operators, contractors and delivery fleets are our main commercial callers in Mountain View. Tell dispatch the vehicle's weight and length and whether passengers need to be picked up by another vehicle. If the tow is headed south, keep in mind that Highway 85 is closed to trucks over 9,000 pounds between I-280 in Cupertino and US 101 in San Jose, so heavy vehicles go by 101 or 280.",
    localGuide: [
      {
        "title": "72 hours, then 1,000 feet",
        "body": "City Code section 19.72 prohibits leaving a vehicle on a public street, alley or city lot for more than 72 hours in a row. After 72 hours it has to move at least 1,000 feet and cannot return to the same spot for 24 hours; a vehicle that comes back early can be removed right away. A car that does not run cannot meet that rule on its own, so it needs to be towed to a shop or to private property.",
        "source": {
          "label": "Mountain View Police parking and towing",
          "url": "https://www.mountainview.gov/our-city/departments/police/general-information/parking-and-towing"
        }
      },
      {
        "title": "Oversized vehicles on narrow streets",
        "body": "Mountain View bans oversized vehicles from parking on streets it has designated as narrow. The rule covers anything over 22 feet long, 7 feet wide or 7 feet high, including boats, large trucks and RVs, and it is enforced where signs are posted; the city finished installing them in February 2022. If you need a motorhome or trailer moved off a signed street, we can tow it to storage or a repair shop.",
        "source": {
          "label": "City of Mountain View narrow streets",
          "url": "https://www.mountainview.gov/our-city/departments/public-works/roads-and-transportation/narrow-streets"
        }
      },
      {
        "title": "Express lanes on 101 and 85",
        "body": "The Santa Clara County express lanes cover six miles of 101 between Highway 237 and Embarcadero Road, plus a mile of 85 between Central Expressway and the 101 interchange. They operate Monday through Friday from 5 a.m. to 8 p.m. in both directions and are free to everyone outside those hours.",
        "source": {
          "label": "Bay Area FasTrak, 101 and 85 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-101-sr85-santa-clara.shtml"
        }
      },
      {
        "title": "Mountain View Police front counter",
        "body": "Questions about a car the police had towed start at the Mountain View Police Department, 1000 Villa Street. The front counter is open Monday through Friday from 8 a.m. to 5 p.m. and Saturday from 9 a.m. to 3 p.m. Call ahead to ask what you need to bring. When the car is released, we can tow it from the storage yard if it will not drive.",
        "source": {
          "label": "Mountain View Police general information",
          "url": "https://www.mountainview.gov/our-city/departments/police/general-information"
        }
      },
      {
        "title": "The Caltrain lot",
        "body": "Caltrain requires a daily ticket or monthly permit in its lots at all hours, and it does not allow oversized vehicles or multi day parking. If your car will not start at the downtown station, arrange the tow that day.",
        "source": {
          "label": "Caltrain parking",
          "url": "https://www.caltrain.com/rider-information/parking"
        }
      }
    ],
    commonScenarios: [
      "Stalls on 101 near the Shoreline Boulevard and Rengstorff Avenue exits",
      "Electric cars that will not start in apartment garages",
      "Motorhomes and trailers that need to leave a signed street",
      "Shuttle buses down in North Bayshore",
      "Breakdowns where 85 and 237 meet",
      "Cars leaving a concert at Shoreline that will not start"
    ],
    responseNote: "Mountain View is covered from our Redwood City yard. Response time usually starts at about 15 minutes when a truck is already south of the yard on 101 and can be quicker if one is close. From Redwood City at commute time it takes longer, and concert nights at Shoreline slow the north end of town. Dispatch gives you the estimate on the call. It is not a guarantee.",
    faqs: [
      {
        "q": "Can you tow a motorhome off a Mountain View street?",
        "a": "Yes. Tell us the length, whether it runs and where it is going. We send a wrecker rated for it and can take it to a repair shop, a storage lot or private property."
      },
      {
        "q": "My car will not start after a show at Shoreline Amphitheatre. Will you come into the lot?",
        "a": "Yes. Tell us the lot letter or the nearest gate. Traffic leaving a concert is slow in both directions, so the estimate will reflect that."
      },
      {
        "q": "Do you pick up from the tech campuses in North Bayshore?",
        "a": "Yes. Give us the building number and garage level, and let campus security know a tow truck is on its way."
      },
      {
        "q": "Is moving my car to the next driveway enough after 72 hours?",
        "a": "No. Mountain View requires a move of at least 1,000 feet, and the car cannot return to the same spot for 24 hours."
      },
      {
        "q": "Do you cover Los Altos?",
        "a": "Yes. Los Altos and Los Altos Hills are served along with Mountain View."
      },
      {
        "q": "Can you take a box truck south on Highway 85?",
        "a": "Only if it is under 9,000 pounds gross. Heavier trucks are barred from 85 between I-280 and US 101 in San Jose, so we route them by 101 or 280."
      }
    ],
    primaryKeyword: "mountain view towing",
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
    testimonials: [
      { name: "Stephanie W.", neighborhood: "Whisman Station", vehicle: "Rivian R1S", quote: "Office loop was chaos — they still threaded the flatbed in cleanly." },
      { name: "Ben H.", neighborhood: "Old Mountain View", vehicle: "Porsche Macan", quote: "Castro on a Saturday night — patient, professional, no horn honking." },
      { name: "Neha P.", neighborhood: "Monta Loma", vehicle: "Hyundai Ioniq 5", quote: "Flatbed operator knew EV tie-downs cold." },
    ],
    signatureColor: "warning",
  },
  {
    ...baseCity("santa-clara", "Santa Clara"),
    heroKicker: "Covered from our San Jose yard, minutes down 101",
    metaTitle: "Santa Clara Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "Towing in Santa Clara from Heavy Haulers' San Jose yard. Cars, EVs, vans and trucks near Levi's Stadium, the university, El Camino Real and on 101 and 237. Call for a quote.",
    h1: "Santa Clara Towing, Game Day or Any Day",
    heroSubhead: "Flatbeds and wreckers for cars, EVs and commercial vehicles across Santa Clara, sent from the neighboring city.",
    localIntro: "Santa Clara shares a border and most of its main roads with San Jose. The north side holds Levi's Stadium, the convention center, Great America and miles of office and data center campuses; the south side has the university, the old town grid and El Camino Real. Heavy Haulers covers the city from 50 N Sunset Avenue in San Jose, a short drive on 101. Most days the work is ordinary breakdowns and shop transfers. On stadium event days the roads change, and dispatch plans around that.",
    neighborhoodIntro: "We tow throughout Santa Clara: the Old Quad near the university, Rivermark, the neighborhoods off Homestead Road and Pruneridge Avenue, the business parks along Scott Boulevard and Bowers Avenue, and the stadium area on Tasman Drive, plus 101, 237 and the San Tomas and Lawrence expressways.",
    confidencePoints: [
      {
        "title": "Based next door",
        "body": "Santa Clara and San Jose run together, so our San Jose trucks reach most of the city without leaving 101 or the expressways for long."
      },
      {
        "title": "Aware of the event calendar",
        "body": "Stadium games and concerts close streets and change traffic patterns, and dispatch checks for them before quoting a time."
      },
      {
        "title": "One call for any size",
        "body": "The same number gets you a flatbed for a sedan or a heavy wrecker for a semi."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric and all wheel drive cars from office campuses along Great America Parkway, apartments in Rivermark and homes near Pruneridge, moved flat.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and SUVs from El Camino Real, a campus lot at the university or the shoulder of San Tomas Expressway.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Event day towing",
        "body": "Cars that will not start in stadium, convention center and amusement park lots, picked up once traffic control lets trucks in.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Service vans, box trucks and shuttles from the industrial streets around Walsh Avenue and Lafayette Street.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and equipment transport",
        "body": "Tractor trailers and buses on 101 and 237, and generators, lifts and other equipment moved by lowboy for campus and data center projects.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    commercialIntro: "Santa Clara's industrial core between 101 and the Caltrain line keeps a steady flow of freight and service trucks. For a breakdown there, tell dispatch the weight, the load and the nearest cross street. If the truck is expected at a campus or a data center, give us the site contact as well, since many of them have a gate procedure for outside vehicles.",
    localGuide: [
      {
        "title": "Vehicle releases at the Northside Substation",
        "body": "Santa Clara Police list vehicle releases among the services at the Northside Substation, 3992 Rivermark Parkway at Harrigan in Rivermark Village, phone 408-615-4744. Its posted hours are 8:30 a.m. to 4:30 p.m. Monday through Thursday and on weekends, closed Fridays. For information about a towed vehicle you can also contact the Records Unit at 408-615-4700. After the release, we can tow the car out of the storage yard.",
        "source": {
          "label": "Santa Clara Police Northside Substation",
          "url": "https://www.santaclaraca.gov/our-city/departments-g-z/police-department/community/northside-substation"
        }
      },
      {
        "title": "Checking for Levi's Stadium events",
        "body": "For stadium traffic advisories the city points people to Santa Clara Police alerts on Nixle; text your ZIP code to 888777 to sign up. If you live or work near Tasman Drive, checking before you plan a tow or a trip to the shop on an event day saves time, because streets around the stadium are managed differently during games and concerts.",
        "source": {
          "label": "City of Santa Clara, Levi's Stadium",
          "url": "https://www.santaclaraca.gov/our-city/santa-clara-stadium-authority/experience-levi-s-stadium"
        }
      },
      {
        "title": "Express lanes on 237",
        "body": "The Highway 237 express lanes run between Dixon Landing Road on I-880 and North Mathilda Avenue, passing the north edge of Santa Clara. They operate Monday through Friday from 5 a.m. to 8 p.m. in both directions and are free to all vehicles at other times.",
        "source": {
          "label": "Bay Area FasTrak, SR 237 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-sr237.shtml"
        }
      },
      {
        "title": "What the Freeway Service Patrol does",
        "body": "On patrolled freeways the service is free: a tire change, a jump start, water for the radiator or a gallon of fuel. Patrol drivers cannot accept tips or sell you services. If the car still will not run, they tow it off the freeway to the nearest safe location identified by CHP and leave it there for you to arrange the rest.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      },
      {
        "title": "Santa Clara station parking",
        "body": "At Caltrain lots a vehicle has to fit in a single space, oversized vehicles are not allowed and multi day parking is not permitted. A car that fails in the station lot needs to be moved the same day.",
        "source": {
          "label": "Caltrain parking",
          "url": "https://www.caltrain.com/rider-information/parking"
        }
      }
    ],
    commonScenarios: [
      "Cars that will not start after a game or concert",
      "Breakdowns on 101 near Great America Parkway and Montague Expressway",
      "Stalls on San Tomas and Lawrence expressways",
      "Students' cars near the university",
      "Service vans down in the industrial area",
      "Shop and dealer transfers along Stevens Creek Boulevard"
    ],
    responseNote: "Santa Clara is covered from our San Jose yard. Response time usually starts at about 15 minutes and can be shorter when a truck is already on 101 or in north San Jose. During events at Levi's Stadium, expect longer for anything north of 101. Dispatch tells you the estimate before you agree, and it is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "My car will not start in a Levi's Stadium lot after the game. Can you get in?",
        "a": "Yes, though usually not until traffic control opens the lot to outside trucks. Call as soon as you know, give us the lot color and number, and dispatch will time the truck for when it can reach you."
      },
      {
        "q": "Where do I go for a release if Santa Clara Police towed my car?",
        "a": "The police list vehicle releases at the Northside Substation on Rivermark Parkway. It is closed on Fridays, so check the hours before you go."
      },
      {
        "q": "Do you tow from Santa Clara University?",
        "a": "Yes. Give us the lot or the nearest building. Students often have us take the car to a shop nearby or to a family address elsewhere in the Bay Area."
      },
      {
        "q": "Can you deliver equipment to a data center site?",
        "a": "Yes. We need the weight and dimensions, the site contact and any delivery window the site enforces."
      },
      {
        "q": "Do you tow on the expressways?",
        "a": "Yes. San Tomas, Lawrence, Central and Montague are county expressways with narrow shoulders, so tell us the nearest cross street and stay well clear of traffic."
      },
      {
        "q": "Is your Santa Clara service the same crew as San Jose?",
        "a": "Yes. The same yard and the same dispatchers cover both cities."
      }
    ],
    primaryKeyword: "santa clara towing",
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("medium_att_service_truck"), img("light_luxury_flatbed")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-jose", anchorBlurb: "Downtown & SJC" },
      { slug: "sunnyvale", anchorBlurb: "Lawrence & 101" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880" },
      { slug: "cupertino", anchorBlurb: "Stevens Creek & 280" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & Castro" },
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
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
    heroKicker: "Covered from San Jose, along I-280",
    metaTitle: "Cupertino Towing | 24/7 Flatbed and EV Towing | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and trucks in Cupertino from our San Jose yard. Stevens Creek Boulevard, De Anza Boulevard, I-280 and Highway 85. Call for a quote.",
    h1: "Cupertino Towing on 280, 85 and Stevens Creek",
    heroSubhead: "Mostly flatbeds, because Cupertino drives mostly newer and electric cars, with wreckers on hand for trucks and equipment.",
    localIntro: "Cupertino lies along I-280 at the foot of the Santa Cruz Mountains, with Highway 85 cutting across its east side and Stevens Creek Boulevard and De Anza Boulevard forming the main crossroads. Heavy Haulers covers the city from 50 N Sunset Avenue in San Jose, coming west on 280. It is a residential and office city, and most of what we do here is flatbed towing: a car that will not start in a driveway, an EV that needs to get to a service center, a fender bender on De Anza. Tell dispatch what you have and where it is going.",
    neighborhoodIntro: "We tow across Cupertino, including Monta Vista, Rancho Rinconada, Garden Gate, Seven Springs, the streets around De Anza College and Apple Park, and the foothills toward Stevens Canyon, as well as Saratoga and west San Jose nearby.",
    confidencePoints: [
      {
        "title": "A straight run on 280",
        "body": "From San Jose our trucks take 280 west to the Wolfe Road, De Anza Boulevard or Foothill exits, with no need to cross town on surface streets."
      },
      {
        "title": "Gentle with newer cars",
        "body": "Flatbed loading and wheel straps are standard."
      },
      {
        "title": "No surprises on price",
        "body": "Dispatch quotes the trip from pickup to drop off before a truck is sent."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars and hybrids from home garages in Monta Vista and Rancho Rinconada and from office lots off De Anza Boulevard, moved flat to the service center of your choice.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and SUVs from the Main Street Cupertino garage, the De Anza College lots or the side of Stevens Creek Boulevard.",
        "imageId": "light_suv_tree_lined"
      },
      {
        "title": "Foothill and driveway recovery",
        "body": "Vehicles stuck on steep or narrow driveways near Stevens Canyon and Regnart roads, winched to level ground and then loaded.",
        "imageId": "light_hillside_recovery"
      },
      {
        "title": "Medium duty towing",
        "body": "Contractor trucks, delivery vans and shuttles, most of them working home remodels and the office campuses.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing and equipment transport",
        "body": "Buses and trucks on 280, and excavators and other machinery brought to job sites by lowboy along the city's approved truck routes.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Cupertino is strict about where trucks can go. Highway 85 is closed to trucks over 9,000 pounds, the city marks stretches of Stevens Creek Boulevard and McClellan Road as no trucks at any time, and commercial and oversized vehicles are expected to use approved routes. Give dispatch the weight and dimensions of the truck or machine and the address, and we will work out a legal way in and out.",
    localGuide: [
      {
        "title": "No trucks over 9,000 pounds on Highway 85",
        "body": "Caltrans prohibits trucks over 9,000 pounds gross weight on 18.4 miles of Highway 85 from I-280 in Cupertino to US 101 in south San Jose. The posted alternates are Highway 17, US 101 and I-280. A heavy vehicle being towed out of Cupertino follows the same rule, so it leaves by 280.",
        "source": {
          "label": "Caltrans truck restrictions, Route 85",
          "url": "https://dot.ca.gov/programs/traffic-operations/legal-truck-access/restrict-route-85"
        }
      },
      {
        "title": "Streets marked no trucks",
        "body": "The city's truck map shows \"no trucks anytime\" on Stevens Creek Boulevard between Bubb Road and Foothill Boulevard and on McClellan Road between Club House Lane and Tressler Court. It also lists the Foothill Boulevard underpass clearances as 15 feet 2 inches northbound and 15 feet 4 inches southbound.",
        "source": {
          "label": "City of Cupertino truck traffic restrictions",
          "url": "https://www.cupertino.gov/files/assets/city/v/1/departments/documents/public-works/engineering/truck-traffic-restrictions.pdf"
        }
      },
      {
        "title": "72 hours, and no repairs at the curb",
        "body": "Cupertino's parking guidance says a vehicle may not stay parked longer than 72 hours in a row without being moved, and that repairing a vehicle on the street is prohibited. So a car that breaks down at the curb cannot legally be fixed where it sits; it has to go to a driveway or a shop. On streets with posted sweeping restrictions, cars parked during the posted times can be cited.",
        "source": {
          "label": "City of Cupertino parking regulations",
          "url": "https://www.cupertino.gov/Your-City/Departments/Community-Development/Code-Enforcement/Resources/Know-Your-Code/Parking-Regulations"
        }
      },
      {
        "title": "Cupertino is patrolled by the Sheriff",
        "body": "Cupertino does not have its own police department. The Santa Clara County Sheriff's West Valley Patrol Division serves the city from 1601 South De Anza Boulevard, Suite 148, with a business line at 408-868-6600 and office hours Monday through Friday from 8:30 a.m. to 3:30 p.m. If deputies had your car towed, start there to ask how to get it released.",
        "source": {
          "label": "Santa Clara County Sheriff, West Valley Patrol",
          "url": "https://sheriff.santaclaracounty.gov/bureaus/law-enforcement/west-valley-patrol-division"
        }
      },
      {
        "title": "Moving commercial and oversized vehicles",
        "body": "The city's rules for trucks are in Municipal Code chapter 11.32, and its transportation permit page says commercial and oversized vehicles must use approved routes and obey posted restrictions. The city issues transportation permits for these moves through Public Works.",
        "source": {
          "label": "City of Cupertino transportation permits",
          "url": "https://www.cupertino.gov/Your-City/Departments/Public-Works/Permitting-Development-Services/Transportation-Permits-for-Commercial-Trucks"
        }
      }
    ],
    commonScenarios: [
      "Cars that will not start in home garages",
      "Electric cars going to a service center",
      "Collisions at Stevens Creek and De Anza boulevards",
      "Breakdowns on 280 near Wolfe Road and Foothill Expressway",
      "Students' cars at De Anza College",
      "Contractor trucks and equipment at remodel sites"
    ],
    responseNote: "Cupertino is covered from our San Jose yard by way of 280. Response time usually starts at about 15 minutes when a truck is already in west San Jose or Santa Clara and can be less if one is close. From the yard in commute traffic it is longer, and the foothill roads add time. Dispatch gives you the estimate when you call. It is not a guarantee.",
    faqs: [
      {
        "q": "My car broke down in front of my house. Can a mobile mechanic fix it at the curb?",
        "a": "Not legally on the street. Cupertino prohibits vehicle repair on the street, so the usual answer is a short tow into your driveway or to a shop."
      },
      {
        "q": "Can you tow a heavy truck out of Cupertino on Highway 85?",
        "a": "No. Trucks over 9,000 pounds are barred from 85 between 280 and 101, and that applies to a truck under tow. We take 280 instead."
      },
      {
        "q": "Do you tow from De Anza College parking lots?",
        "a": "Yes. Tell us the lot letter and whether the car is in the parking structure. If it is, we need the level."
      },
      {
        "q": "Who do I call if the Sheriff had my car towed in Cupertino?",
        "a": "The West Valley Patrol Division at 408-868-6600 during office hours. After the release, we can tow the car from the yard."
      },
      {
        "q": "Do you go up Stevens Canyon Road?",
        "a": "Yes. The road is narrow and winding, so tell us how far up you are and whether the vehicle is on the pavement."
      },
      {
        "q": "Do you serve Saratoga and Los Gatos?",
        "a": "Yes. Both are reached from the same San Jose yard."
      }
    ],
    primaryKeyword: "cupertino towing",
    images: { hero: img("light_rivian_ev"), services: [img("light_luxury_flatbed"), img("light_suv_highway"), img("light_suv_tree_lined")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "sunnyvale", anchorBlurb: "Lawrence & 101" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & Castro" },
      { slug: "san-jose", anchorBlurb: "Willow Glen & 87" },
      { slug: "santa-clara", anchorBlurb: "Levi's & Central Expy" },
      { slug: "milpitas", anchorBlurb: "Great Mall & 880/680" },
      { slug: "palo-alto", anchorBlurb: "Sand Hill & Stanford" },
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
    heroKicker: "Covered from our San Jose yard, north on 680",
    metaTitle: "Milpitas Towing | 24/7 Car and Truck Towing | Heavy Haulers",
    metaDescription: "Towing in Milpitas from Heavy Haulers' San Jose yard. Cars, EVs, vans and heavy trucks on I-880, I-680, Highway 237 and around the Great Mall. Call for a quote.",
    h1: "Milpitas Towing Between 880 and 680",
    heroSubhead: "A flatbed for your car or a wrecker for your truck in Milpitas, sent from the next city south.",
    localIntro: "Milpitas is squeezed between two interstates. I-880 runs up its west side, I-680 along the east, and Highway 237 and Calaveras Boulevard connect them through the middle of town. That makes it a shortcut for commuters and for freight, and a common place to break down. Heavy Haulers covers Milpitas from 50 N Sunset Avenue in San Jose, which sits close to 680 and 101. Tell dispatch which freeway or street you are on, what the vehicle is and where it needs to go.",
    neighborhoodIntro: "We tow all over Milpitas: the Great Mall and transit center area, midtown along Main Street, the neighborhoods east of 680 up to the foothills, the industrial parks off McCarthy Boulevard and Montague Expressway, and the 880, 680 and 237 freeway segments through town.",
    confidencePoints: [
      {
        "title": "Close to 680",
        "body": "Our San Jose yard is a short drive from the 680 on ramp, the most direct way into Milpitas."
      },
      {
        "title": "Car and truck work alike",
        "body": "Half our Milpitas calls are commuter cars and half are vans and trucks from the industrial parks, and we send the right equipment for each."
      },
      {
        "title": "Straightforward dispatch",
        "body": "You get a price and a time estimate on the first call, based on where the nearest truck is."
      }
    ],
    serviceHighlights: [
      {
        "title": "Light duty towing",
        "body": "Cars, SUVs and pickups from the Great Mall lots, a street off Jacklin Road or the shoulder of Calaveras Boulevard, taken to the shop or home you name.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "Flatbed and EV towing",
        "body": "Electric and all wheel drive cars from office lots on McCarthy Boulevard and homes in the hills, loaded flat and strapped at the wheels.",
        "imageId": "light_rivian_ev"
      },
      {
        "title": "Medium duty towing",
        "body": "Box trucks, parcel vans and service trucks from the warehouses and tech manufacturing sites on the west side.",
        "imageId": "medium_commercial_truck_recovery"
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers on 880 and 680, including loaded trucks and trailers that have to come off the freeway separately.",
        "imageId": "heavy_semi_reefer"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts and plant equipment moved between industrial tenants, and construction machinery brought to building sites.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Freight moves through Milpitas constantly on its way between the Port of Oakland, the South Bay and the Central Valley. When a truck breaks down on 880 or 680 here, tell dispatch the direction, the nearest exit, the gross weight and the cargo. For pickups inside an industrial park, the dock number and a contact on site let the wrecker go straight to the truck.",
    localGuide: [
      {
        "title": "Three sets of express lanes",
        "body": "Milpitas touches three express lane systems. The Highway 237 lanes run from Dixon Landing Road on I-880 to North Mathilda Avenue. The I-880 lanes begin at Dixon Landing Road and head north. The I-680 Sunol lane runs southbound from Highway 84 down to Highway 237. All operate Monday through Friday from 5 a.m. to 8 p.m. and are free to every driver outside those hours.",
        "source": {
          "label": "Bay Area FasTrak, SR 237 express lanes",
          "url": "https://www.bayareafastrak.org/en/toll-locations/express-lanes-sr237.shtml"
        }
      },
      {
        "title": "Parking at the Milpitas Transit Center",
        "body": "VTA, not BART, runs the parking at the Milpitas Transit Center. Fees are enforced 24 hours a day, seven days a week, holidays included, and parking is not free in the evening or on weekends. VTA lists a daily permit for 24 hours and a long term rate for stays of two days or more. If your car will not start when you get back, your permit clock is still running, so call sooner rather than later.",
        "source": {
          "label": "VTA transit center parking",
          "url": "https://www.vta.org/faq/parking-free-after-3-pm-4am-weekends-or-holidays-milpitas-and-berryessa-transit-centers"
        }
      },
      {
        "title": "Freeway Assist on 880, 680 and 237",
        "body": "If you break down and it is not an emergency, dial 511 and say \"Freeway Assist\". The call center works out where you are and what help to send. Freeway Service Patrol help is free, and a car that cannot be restarted is taken to the nearest safe location identified by CHP. Getting it from there to a repair shop is a separate tow.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      },
      {
        "title": "Your right to a hearing after a police tow",
        "body": "When a California police agency stores or impounds a vehicle, state law lets the owner ask that agency for a hearing on whether the tow was valid. The request has to be made within 10 days of the date on the notice. For a tow ordered in Milpitas, contact the Milpitas Police Department to ask for the hearing and for what you need to get the car released.",
        "source": {
          "label": "California Vehicle Code 22852",
          "url": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=22852."
        }
      }
    ],
    commonScenarios: [
      "Breakdowns on I-880 near Dixon Landing Road and Highway 237",
      "Stalls on I-680 near Calaveras Boulevard and Jacklin Road",
      "Cars that will not start at the Great Mall",
      "Commuters' cars at the transit center",
      "Box trucks down in the industrial parks",
      "Collisions on Montague Expressway"
    ],
    responseNote: "Milpitas is covered from our San Jose yard. Response time usually starts at about 15 minutes and can be shorter when a truck is already on 680 or in north San Jose. The west side near 880 and McCarthy Boulevard takes a little longer to reach, and both freeways back up badly in the afternoon. Dispatch gives you the estimate up front. It is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "I am stuck where 880 meets 237. How do I describe where I am?",
        "a": "Tell us which freeway you were on, the direction and which ramp you took or were about to take. That interchange has several long connectors, and the detail matters."
      },
      {
        "q": "My car will not start at the Great Mall. Which entrance should I give you?",
        "a": "The entrance number nearest your car, or the name of the closest store. The lot is large, and that gets the driver to the right side."
      },
      {
        "q": "Can you tow a tractor and trailer off 680?",
        "a": "Yes. Tell us the gross weight and the cargo. Depending on the problem, we tow the combination together or take the tractor and trailer separately."
      },
      {
        "q": "Does the Freeway Service Patrol take my car to a shop?",
        "a": "No. It takes the car to a safe spot off the freeway and leaves it. We do the tow from there to your mechanic."
      },
      {
        "q": "Do you tow up into the Milpitas hills and Ed Levin Park?",
        "a": "Yes. Calaveras Road gets narrow past the park, so tell us how far up you are."
      },
      {
        "q": "Can you take my car from Milpitas to a shop in Fremont?",
        "a": "Yes. Fremont is the next city north and a common destination. Give us the shop address for the quote."
      }
    ],
    primaryKeyword: "milpitas towing",
    images: { hero: img("light_suv_highway"), services: [img("light_rivian_ev"), img("medium_commercial_truck_recovery"), img("medium_att_service_truck")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "fremont", anchorBlurb: "Warm Springs & Auto Mall" },
      { slug: "san-jose", anchorBlurb: "Downtown & SJC" },
      { slug: "santa-clara", anchorBlurb: "Levi's & 101" },
      { slug: "hayward", anchorBlurb: "880 toward the Bay" },
      { slug: "pleasanton", anchorBlurb: "680 north Tri-Valley" },
      { slug: "livermore", anchorBlurb: "580 & Altamont" },
    ],
    testimonials: [
      { name: "Oscar R.", neighborhood: "Jacklin", vehicle: "Chevy Silverado", quote: "Merge was a nightmare — they still found me and kept me calm." },
      { name: "Tina L.", neighborhood: "McCarthy Ranch", vehicle: "Tesla Model 3", quote: "Outlet traffic chaos — flatbed operator was a pro." },
      { name: "George H.", neighborhood: "Midtown", vehicle: "Isuzu NPR", quote: "Right truck for our GVWR. Fleet manager approved invoice same day." },
    ],
    signatureColor: "warning",
  },
];
