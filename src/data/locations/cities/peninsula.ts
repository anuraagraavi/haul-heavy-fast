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
    heroKicker: "Dispatched from our Brisbane yard, just south of the city line",
    metaTitle: "San Francisco Towing | 24/7 Flatbed and Heavy Duty | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and trucks in San Francisco at any hour from our yard in Brisbane. Hills, garages and freeway shoulders. Call for a quote and a time estimate.",
    h1: "Towing in San Francisco, Hills and Garages Included",
    heroSubhead: "Flatbeds and wreckers for cars, EVs, delivery vans and big trucks anywhere in the city, sent from a yard a few minutes down 101.",
    localIntro: "Heavy Haulers runs its San Francisco trucks out of 351 Industrial Way in Brisbane, right off US 101 at the southern edge of the city. That puts us close to Bayview, the Mission, Potrero Hill and SoMa, and a straight run up 101 or 280 to the rest of town. San Francisco is hard on vehicles and on tow trucks alike: steep grades, tight garages, double parked streets and almost no shoulder. When you call, dispatch asks what the vehicle is, exactly where it sits and where it is going, then sends a truck that can actually get to it.",
    neighborhoodIntro: "We tow across all of San Francisco, from the Financial District and SoMa to the Sunset, the Richmond, the Marina, Noe Valley and the Excelsior, plus the 101 and 280 freeway segments inside the city. Tell us if the car is on a hill, in an alley or below ground, because that changes which truck we send.",
    confidencePoints: [
      {
        "title": "Close to the city line",
        "body": "The Brisbane yard sits beside 101, so a truck is on the freeway into San Francisco within a couple of minutes of leaving."
      },
      {
        "title": "Used to San Francisco streets",
        "body": "Our drivers load on grades, in narrow one way streets and beside streetcar tracks every week, and they know where a flatbed can and cannot stop."
      },
      {
        "title": "You talk to dispatch, not a menu",
        "body": "The San Francisco line is answered by a dispatcher at any hour, and the quote covers the trip from pickup to drop off."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars, all wheel drive cars and anything low rides flat on the deck. On a steep block the driver will usually load from the downhill side, so tell us which way the car is facing.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars, SUVs and pickups from a curb in the Sunset, a driveway in Bernal Heights or the side of the Central Freeway, taken to your shop, dealer or home.",
        "imageId": "light_suv_tree_lined"
      },
      {
        "title": "Garage and tight space recovery",
        "body": "Cars that will not start in apartment and office garages around SoMa and downtown. Give us the posted clearance and the level so we bring equipment that fits under the beams.",
        "imageId": "light_hillside_recovery"
      },
      {
        "title": "Medium duty towing",
        "body": "Delivery vans, box trucks, shuttle buses and work trucks, the vehicles that keep the city's shops, hotels and job sites supplied.",
        "imageId": "medium_recology_street"
      },
      {
        "title": "Heavy duty towing and equipment transport",
        "body": "Buses, tractor trailers and motorhomes on 101 and 280, and construction machinery moved by lowboy to and from building sites in the city.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    commercialIntro: "Contractors, delivery fleets and bus operators call us for breakdowns inside San Francisco. Have the gross weight, the load and the exact block ready, along with any loading zone or alley we can work from. If the truck is hauling fuel or other placarded cargo, say so: Caltrans does not allow flammable tank vehicles or certain explosives on the Bay Bridge, so the route east has to be planned around that.",
    localGuide: [
      {
        "title": "If the city towed your car",
        "body": "Cars towed by SFMTA or the police go to the city impound at 450 7th Street, which is open 24 hours a day, holidays included. Call 415-865-8200 to confirm the vehicle is there before you go. The registered owner has to claim it in person and pay the fees, and someone acting for the owner may need a signed form. Some oversized vehicles are taken to a second lot in Daly City instead. If the car does not run once it is released, we can pick it up from the impound.",
        "source": {
          "label": "SFMTA towed vehicles",
          "url": "https://www.sfmta.com/getting-around/drive-park/towed-vehicles"
        }
      },
      {
        "title": "Contesting a tow in San Francisco",
        "body": "You can ask SFMTA for a hearing within 30 days of the tow date, in writing, by phone or by video. If the car is still in the impound and you cannot pay to get it out, the agency offers a hearing within two business days through its Tow Hearing Coordinator at 415-646-2020. Tows ordered by the police department are handled separately by its STOP unit.",
        "source": {
          "label": "SFMTA contest a tow",
          "url": "https://www.sfmta.com/getting-around/drive-park/towed-vehicles/contest-tow"
        }
      },
      {
        "title": "The 72 hour rule and hill parking",
        "body": "Where no other limit is posted, a car can stay in one spot on a San Francisco street for up to 72 hours. After that it can be marked, and it can be towed if it has not moved by the time on the notice. A residential permit does not change this. On any grade of 3 percent or more you are also expected to curb your wheels and set the brake. If a car that will not start is coming up on 72 hours, moving it to a shop or a driveway is cheaper than an impound.",
        "source": {
          "label": "SFMTA parking rules",
          "url": "https://www.sfmta.com/getting-around/drive-park/how-avoid-parking-tickets"
        }
      },
      {
        "title": "Stalled on 101 or 280 in the city",
        "body": "The Freeway Service Patrol works the 101 and 280 corridors in San Francisco on weekdays from 5:30 a.m. to 7:30 p.m. It is free, and it will try a quick fix or move you off the freeway to a spot chosen by CHP, but it will not take the car to your mechanic. Breakdowns on the bridges are handled by Caltrans crews rather than the patrol. Once you are off the freeway or off the bridge, call us for the tow to wherever the car needs to go.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    commonScenarios: [
      "Cars that will not start in underground garages",
      "Breakdowns on 101 near Hospital Curve and on 280",
      "Electric cars out of charge on a hill",
      "Collision tows to body shops in the Bayshore and SoMa",
      "Delivery vans and box trucks down in a loading zone",
      "Cars released from the 7th Street impound that do not run"
    ],
    responseNote: "San Francisco calls are covered from our Brisbane yard at the south end of the city. Response time usually starts at about 15 minutes for the southern and eastern neighborhoods and can be shorter when a truck is already in town. The Richmond, the Marina and the far side of the Sunset take longer, and so does anything during a ballgame, a parade or the evening commute. Dispatch tells you the estimate before you commit, and it is an estimate, not a promise.",
    faqs: [
      {
        "q": "Can you load a car on a steep San Francisco street?",
        "a": "Yes. Tell dispatch the cross streets and whether the car points uphill or downhill. On steep blocks the driver chocks the wheels and loads from the low side, and may ask to roll the car to a flatter spot first if it is safe."
      },
      {
        "q": "My car is in a garage with a low ceiling. What do you need to know?",
        "a": "The posted clearance at the entrance, the level the car is on, and whether it rolls and steers. With that we can bring low clearance equipment to bring it up to the street and then load it on the flatbed."
      },
      {
        "q": "Can you collect my car from the impound on 7th Street?",
        "a": "Yes, once you have claimed it and paid the city's fees. Only the registered owner or an authorized person can get it released. After that we can tow it from the lot to a shop or your home."
      },
      {
        "q": "Do you take cars from San Francisco to the East Bay or the Peninsula?",
        "a": "Yes. We tow from the city to any Bay Area address. Give us both ends of the trip so the quote covers the full distance and any bridge toll."
      },
      {
        "q": "Do you work during Giants games and big events?",
        "a": "Yes. Trucks keep running, but closed streets and event traffic slow everyone down, so the estimate dispatch gives you will reflect that."
      },
      {
        "q": "Can you tow a tour bus or a loaded box truck inside the city?",
        "a": "Yes, with a medium or heavy wrecker. Have the weight and the length ready, and tell us about any low wires, tight turns or bus zones near the vehicle."
      }
    ],
    primaryKeyword: "san francisco towing",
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
  },
  {
    ...baseCity("daly-city", "Daly City"),
    heroKicker: "Ten minutes up 101 and 280 from our Brisbane yard",
    metaTitle: "Daly City Towing | 24/7 Tow Trucks and Flatbeds | Heavy Haulers",
    metaDescription: "Towing in Daly City from Heavy Haulers' yard in Brisbane. Cars, EVs, vans and trucks on I-280, Highway 1 and the hills of Westlake and St. Francis Heights. Call for a quote.",
    h1: "Daly City Towing, on 280, Skyline and Every Hill Between",
    heroSubhead: "A flatbed or wrecker for your car, EV, van or truck in Daly City, sent from the yard next door in Brisbane.",
    localIntro: "Daly City sits where I-280, Highway 1 and Skyline Boulevard come together, and a lot of Peninsula traffic passes through it in fog. Heavy Haulers covers the city from 351 Industrial Way in Brisbane, on the other side of San Bruno Mountain. Our drivers come over on Guadalupe Canyon Parkway or around on 101 and 280, depending on where you are. Tell dispatch your cross streets or the nearest freeway exit, what you are driving and where it should go, and we will send a truck sized for it.",
    neighborhoodIntro: "We tow in every part of Daly City, including Westlake, Serramonte, St. Francis Heights, Crocker, Southern Hills and the Top of the Hill, as well as Colma and Broadmoor next door. Many streets here are steep and lined with parked cars on both sides, so let us know if the vehicle is on a grade or boxed in.",
    confidencePoints: [
      {
        "title": "Based over the hill",
        "body": "Our nearest trucks are in Brisbane, a short drive from the east side of Daly City and from the 280 and 101 ramps."
      },
      {
        "title": "Careful in fog and on grades",
        "body": "Drivers set out cones and lights before they load, which matters on Skyline and 280 when visibility drops."
      },
      {
        "title": "One quote for the whole trip",
        "body": "Dispatch prices the tow from where the car sits to where it is going before a truck is sent."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric and all wheel drive cars are carried on a flatbed. If the car is out of charge at Serramonte Center or stuck in a home garage, tell us whether it will go into neutral.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Sedans, SUVs and pickups from a Westlake driveway, a spot near the BART station or the shoulder of 280, delivered to the shop or address you pick.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Hillside and driveway recovery",
        "body": "Cars that have rolled against a curb, slid off a steep driveway or bottomed out, winched back onto pavement before they are loaded.",
        "imageId": "light_hillside_recovery"
      },
      {
        "title": "Medium duty towing",
        "body": "Work vans, box trucks and shuttle buses that serve the shopping centers, the car dealers on Serramonte Boulevard and the cemeteries in Colma.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Buses, motorhomes and tractor trailers on 280 and Highway 1, including loaded trucks that cannot be driven off the freeway.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    commercialIntro: "If you run vans or trucks through Daly City, note that the city does not allow oversized vehicles to park on any street from 5 p.m. to 7 a.m. A truck that breaks down late in the day cannot simply be left at the curb overnight. Call with the weight, the length and where it is, and we will move it to your yard or a shop before the restriction starts.",
    localGuide: [
      {
        "title": "Getting a release from Daly City Police",
        "body": "When Daly City Police have a car towed, the tow yard will not hand it over until you bring a release from the department at City Hall, 333 90th Street, second floor. The city says releases are available 24 hours a day. Bring a valid driver's license or a licensed driver, proof of insurance and current registration or a DMV moving permit. The registered owner has to be there or give written authorization. Towing and storage charges are paid separately at the yard. If the car cannot be driven afterward, we can tow it from the yard.",
        "source": {
          "label": "Daly City vehicle releases",
          "url": "https://www.dalycity.org/571/Vehicle-Releases"
        }
      },
      {
        "title": "No overnight street parking for oversized vehicles",
        "body": "Under city ordinance, oversized vehicles may not park on any Daly City street between 5 p.m. and 7 a.m. The definition covers vehicles 22 feet or longer, 6 feet 6 inches or wider, with more than two axles, or rated at 10,000 pounds or more. That takes in many box trucks, motorhomes and trailers.",
        "source": {
          "label": "Daly City Ordinance 1467",
          "url": "https://www.dalycity.org/DocumentCenter/View/7934/Ordinance-1467"
        }
      },
      {
        "title": "Street sweeping tickets last the full posted time",
        "body": "Daly City can cite a car at any point during the posted sweeping hours, even after the sweeper has passed, because a second pass or a hand crew may follow. If your car will not start on a sweeping day, it is worth having it moved rather than hoping the truck has already been by.",
        "source": {
          "label": "Daly City street sweeping",
          "url": "https://dalycity.org/459/Street-Sweeping-Parking-Restrictions-Cit"
        }
      },
      {
        "title": "Leaving a car at Daly City BART",
        "body": "BART does not allow a car to stay in its lots for more than 24 hours unless it is a weekend or you hold multi day reserved parking for a trip. A car left longer can be fined or towed at the owner's expense. If yours will not start when you get back to the station, call before it runs past the limit.",
        "source": {
          "label": "BART parking rules",
          "url": "https://www.bart.gov/siteinfo/parking"
        }
      },
      {
        "title": "Stalled on 280 or 101",
        "body": "On weekdays from 5:30 a.m. to 7:30 p.m. the Freeway Service Patrol covers the northern Peninsula stretches of 280 and 101. It is free and can change a tire or add a gallon of fuel. If the car still will not go, the patrol moves it to a safe place off the freeway and leaves it there. We handle the tow from that point to your mechanic or your home.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    commonScenarios: [
      "Breakdowns on 280 near the Highway 1 split",
      "Cars that will not start at Serramonte Center",
      "Dead batteries after a week parked in the fog",
      "Vehicles stuck on steep driveways",
      "Cars left too long at the BART station",
      "Dealer and body shop transfers along Serramonte Boulevard"
    ],
    responseNote: "Daly City is covered from our Brisbane yard. Response time usually starts at about 15 minutes for the east side of the city and can be quicker when a truck is passing on 280. Westlake, the Skyline side and the coast take a little longer, and heavy fog slows everything. You get the estimate from dispatch on the phone, and it is an estimate rather than a guarantee.",
    faqs: [
      {
        "q": "Do you tow from the 280 shoulder in Daly City?",
        "a": "Yes. Give dispatch the direction you were heading and the last exit sign you passed. Stay in the car with your seat belt on if you are close to traffic."
      },
      {
        "q": "Can I leave my broken down work truck on the street overnight?",
        "a": "Usually not if it is an oversized vehicle. Daly City bans those from every street between 5 p.m. and 7 a.m. We can move it to a yard or shop the same day."
      },
      {
        "q": "Where do I get the paper I need to pick up a car Daly City Police towed?",
        "a": "From the police department at City Hall on 90th Street, which issues releases around the clock. Bring your license, insurance and registration. We can tow the car from the storage yard after that if it does not run."
      },
      {
        "q": "Do you also cover Colma and Broadmoor?",
        "a": "Yes. Both are surrounded by Daly City and are served by the same trucks."
      },
      {
        "q": "My car slid partway down my driveway. Can you pull it back?",
        "a": "In most cases, yes. The driver winches it back to level ground first and then decides whether it can be driven or needs a tow."
      },
      {
        "q": "Can you take my car from Daly City into San Francisco?",
        "a": "Yes. A lot of our Daly City tows end at shops and dealers in the city or farther down the Peninsula. Tell us the address and it goes into the quote."
      }
    ],
    primaryKeyword: "daly city towing",
    images: { hero: img("light_suv_tree_lined"), services: [img("light_suv_highway"), img("light_rivian_ev"), img("light_ram_truck")], finalCta: img("light_accident_recovery") },
    relatedCities: [
      { slug: "san-francisco", anchorBlurb: "SF hills & garages — same dispatch network" },
      { slug: "south-san-francisco", anchorBlurb: "Industrial City & Oyster Point nearby" },
      { slug: "san-mateo", anchorBlurb: "Peninsula bridge routing toward CA-92" },
      { slug: "burlingame", anchorBlurb: "Broadway corridor & SFO approach" },
      { slug: "redwood-city", anchorBlurb: "Mid-Peninsula dispatch anchor" },
      { slug: "palo-alto", anchorBlurb: "Stanford / El Camino flatbed routing" },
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
    heroKicker: "Next door to our Brisbane yard on the 101 corridor",
    metaTitle: "South San Francisco Towing | 24/7 Car and Truck Towing | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, work vans and heavy trucks in South San Francisco from our Brisbane yard. Oyster Point, downtown and 101. Call for a quote and a time estimate.",
    h1: "South San Francisco Towing for Cars, Vans and Heavy Trucks",
    heroSubhead: "From Oyster Point and the East of 101 industrial area to Westborough, with trucks based one exit north.",
    localIntro: "South San Francisco is a working city: biotech campuses at Oyster Point, warehouses and freight forwarders east of 101, the airport just to the south, and neighborhoods climbing the hill toward Skyline. Heavy Haulers covers it from 351 Industrial Way in Brisbane, the next city up Bayshore Boulevard. Because so much of the traffic here is commercial, we get as many calls for vans, box trucks and tractor trailers as for cars. Dispatch asks what the vehicle is and what it weighs, then sends a flatbed, a medium wrecker or a heavy wrecker to match.",
    neighborhoodIntro: "We tow throughout South San Francisco: downtown and Grand Avenue, Sunshine Gardens, Westborough, Winston Manor, Avalon, Sign Hill and the whole industrial district east of 101 out to Oyster Point. We also reach the 101, 280 and 380 freeway segments around the city.",
    confidencePoints: [
      {
        "title": "One exit away",
        "body": "Our Brisbane yard is a few minutes up Bayshore Boulevard and 101, which keeps the drive short for calls east of the freeway and downtown."
      },
      {
        "title": "Set up for commercial vehicles",
        "body": "We send medium and heavy wreckers here regularly, and dispatch asks about weight and cargo before choosing a truck."
      },
      {
        "title": "Straight answers on timing",
        "body": "You get a time estimate and a price for the full trip before anything is hooked up."
      }
    ],
    serviceHighlights: [
      {
        "title": "Medium duty towing",
        "body": "Cargo vans, box trucks, reefer trucks and shuttle buses from loading docks and yards along East Grand Avenue, Utah Avenue and South Airport Boulevard.",
        "imageId": "medium_commercial_truck_recovery",
        "featured": true
      },
      {
        "title": "Heavy duty towing and recovery",
        "body": "Tractor trailers and buses on 101 and 380 and in the freight district, including loaded trucks and trailers that have to be moved separately.",
        "imageId": "heavy_semi_reefer"
      },
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars and company vehicles from campus garages at Oyster Point and from homes on the west side, carried flat with all four wheels secured.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Light duty towing",
        "body": "Cars and pickups from Grand Avenue, the Miller Avenue garage, the BART station on Mission Road or a hillside street in Westborough.",
        "imageId": "light_suv_highway"
      },
      {
        "title": "Equipment transport",
        "body": "Forklifts, scissor lifts and construction machinery hauled between job sites, rental yards and warehouses on the Peninsula.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "South San Francisco designates signed truck routes for vehicles over three tons, and the city code lists every public street east of 101 as one, along with El Camino Real, Junipero Serra Boulevard and part of Hickey Boulevard. In practice that means a heavy truck can be worked on and towed almost anywhere in the industrial district, while a breakdown on a west side residential street takes more planning. Tell dispatch the weight and the address and we will sort out the route.",
    localGuide: [
      {
        "title": "If South San Francisco Police towed your vehicle",
        "body": "Call the police department at 650-877-8900 with your plate number, or go to the station with photo identification showing you are the registered owner. If the tow was for expired registration or five or more unpaid parking tickets, clear that with DMV first and bring the receipts. Anyone without a valid license needs to bring a licensed driver. The police give you the release and you pay towing and storage to the tow company. You can also ask for a post storage hearing, which the city says must be requested in person at the department.",
        "source": {
          "label": "South San Francisco Police services",
          "url": "https://www.ssfca.gov/Departments/Police-Department/Divisions/Services"
        }
      },
      {
        "title": "72 hours on the street, in a lot or in the Miller garage",
        "body": "City code section 11.40.160 bars leaving a vehicle on a public street or in a public lot for more than 72 hours in a row, and the city applies the same limit to the Miller Avenue garage. Officers may chalk tires and note the odometer, and the police say that just pushing or rolling the car a few feet does not count as moving it. A car that does not run needs to go somewhere off the street before the clock runs out.",
        "source": {
          "label": "South San Francisco Police FAQs",
          "url": "https://www.ssfca.gov/Departments/Police-Department/FAQs"
        }
      },
      {
        "title": "Where heavy trucks are allowed",
        "body": "Vehicles over three tons gross weight are expected to stay on signed truck routes. Under the municipal code those include all public streets east of US 101, El Camino Real and Junipero Serra Boulevard through the city, and Hickey Boulevard between the two.",
        "source": {
          "label": "South San Francisco Municipal Code 11.32",
          "url": "https://ecode360.com/43446702"
        }
      },
      {
        "title": "Cars left at the BART station",
        "body": "At the South San Francisco station on Mission Road, BART's rules limit parking to 24 hours unless it is a weekend or you have reserved multi day parking for a trip. Cars that overstay can be fined or towed. If you come back to a car that will not start, a quick call keeps it from becoming an overstay.",
        "source": {
          "label": "BART parking rules",
          "url": "https://www.bart.gov/siteinfo/parking"
        }
      },
      {
        "title": "Breakdowns on 101 and 280",
        "body": "The Freeway Service Patrol covers 101 and 280 past South San Francisco on weekdays from 5:30 a.m. to 7:30 p.m. Its drivers will try to get you going for free. If they cannot, they move the vehicle off the freeway to a location picked by CHP and no farther. From there, the tow to a repair shop is a job for us.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    commonScenarios: [
      "Box trucks down at loading docks east of 101",
      "Breakdowns on 101 near the Oyster Point and Grand Avenue exits",
      "Company cars that will not start in campus garages",
      "Rental cars failing on the way to the airport",
      "Cars nearing the 72 hour limit on the street",
      "Forklift and equipment moves between warehouses"
    ],
    responseNote: "South San Francisco is the closest city to our Brisbane yard after Brisbane itself. Response time usually starts at about 15 minutes and is often shorter east of 101 when a truck is free. Westborough and the Skyline side take a bit longer, and a heavy wrecker takes longer to send than a flatbed. Dispatch gives you the estimate when you call, and it is not a guarantee.",
    faqs: [
      {
        "q": "Can you tow a loaded box truck from a dock on East Grand Avenue?",
        "a": "Yes. Tell us the gross weight, what it is carrying and whether the dock area has room for a wrecker to back in. If the load has to be moved to another truck first, say so and we will time the tow around it."
      },
      {
        "q": "My rental car died on the way to SFO. What should I do?",
        "a": "Get to a safe spot, call the rental company so they know, then call us with your location. We can take the car to the rental return or wherever the company tells you."
      },
      {
        "q": "Do you pick up from the biotech campuses at Oyster Point?",
        "a": "Yes. Let the campus security desk know a tow truck is coming and give us the building and garage level. Most of these are flatbed jobs."
      },
      {
        "q": "Is rolling my car a few feet enough to beat the 72 hour rule?",
        "a": "No. South San Francisco Police say pushing or rolling a vehicle does not count as moving it. If it does not run, have it towed to a shop or a private driveway."
      },
      {
        "q": "Do you handle trailers as well as the tractors?",
        "a": "Yes. We can tow a tractor and trailer together or move them one at a time, depending on the damage and the weight."
      },
      {
        "q": "Can a tow truck reach my street in Westborough?",
        "a": "Yes. The hills and curves there are fine for a flatbed. Give us the house number and tell us if the car is on a steep driveway."
      }
    ],
    primaryKeyword: "south san francisco towing",
    images: { hero: img("medium_commercial_truck_recovery"), services: [img("light_rivian_ev"), img("medium_att_service_truck"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-francisco", anchorBlurb: "Downtown SF & Bay Bridge routing" },
      { slug: "daly-city", anchorBlurb: "Skyline & BART-adjacent pickups" },
      { slug: "san-mateo", anchorBlurb: "CA-92 bridge toward mid-Peninsula" },
      { slug: "burlingame", anchorBlurb: "Broadway / Rollins corridor" },
      { slug: "redwood-city", anchorBlurb: "Port & downtown dispatch anchor" },
      { slug: "fremont", anchorBlurb: "East Bay auto row & 880 corridor" },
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
    heroKicker: "Covered from Redwood City, up 101 and El Camino Real",
    metaTitle: "Palo Alto Towing | 24/7 Flatbed and EV Towing | Heavy Haulers",
    metaDescription: "Towing in Palo Alto from Heavy Haulers. Flatbeds for cars and EVs, wreckers for vans and trucks, downtown, around Stanford and on 101 and 280. Call for a quote and time estimate.",
    h1: "Palo Alto Towing for Cars, EVs and Work Trucks",
    heroSubhead: "Careful flatbed towing downtown, in the neighborhoods and around the university, with heavier trucks available when the job calls for one.",
    localIntro: "Palo Alto runs from the baylands and 101 across El Camino Real to the research park and the foothills along 280. Heavy Haulers covers it from our yard at 1320 Marshall Street in Redwood City, a few exits north. Much of our work here is electric cars and newer vehicles that have to be carried flat, along with contractor trucks working on the constant home construction. Tell dispatch where the vehicle is, what it is and where you want it taken, and we will send the truck that suits it.",
    neighborhoodIntro: "We tow across Palo Alto: downtown and University Avenue, California Avenue, Old Palo Alto, Midtown, Barron Park, College Terrace, the Stanford Research Park and the streets around the university and the medical center, plus Los Altos and the 101 and 280 freeway segments nearby.",
    confidencePoints: [
      {
        "title": "A short run from Redwood City",
        "body": "Our trucks come down 101 or El Camino Real, so there is no bridge or mountain road between the yard and Palo Alto."
      },
      {
        "title": "Careful with electric and low cars",
        "body": "Vehicles are loaded on a flatbed and tied down by the wheels, and the driver will ask about tow mode before touching anything."
      },
      {
        "title": "Plain pricing",
        "body": "Dispatch quotes the tow from pickup to destination and tells you the estimate before a truck leaves."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "The service we provide most in Palo Alto. Teslas, Rivians, Lucids and other electric cars are moved flat, whether they are out of charge, locked in park or headed in for body work.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and SUVs from a downtown garage, a driveway in Midtown or the shoulder of Oregon Expressway, delivered to your mechanic, your dealer or your house.",
        "imageId": "light_luxury_flatbed"
      },
      {
        "title": "Medium duty towing",
        "body": "Contractor trucks, delivery vans and shuttle buses, including vehicles working in the research park and at building sites in the neighborhoods.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Buses, motorhomes and tractor trailers on 101 and 280, sent with a wrecker rated for the weight.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Excavators, skid steers and lifts brought to and from job sites by lowboy, following the city's truck routes in and out.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "For trucks and equipment, Palo Alto has rules worth knowing before the tow. The city directs trucks to enter by San Antonio Road from 101, Page Mill Road from 280, El Camino Real or Alma Street, and it requires a wide load permit for any oversized vehicle on city streets, with about three business days for approval. Tell dispatch the dimensions and weight, and we will work out whether the move can go right away or needs a permit first.",
    localGuide: [
      {
        "title": "Every parked vehicle has to move within 72 hours",
        "body": "The city states that any vehicle parked on a public street must be moved every 72 hours, and it runs an abandoned vehicle hotline at 650-329-2258 that neighbors can call. If your car has broken down at the curb and the repair is going to take a while, having it towed to a shop or onto private property keeps it from being reported.",
        "source": {
          "label": "City of Palo Alto parking",
          "url": "https://www.paloalto.gov/Departments/Transportation/Parking"
        }
      },
      {
        "title": "Holding curb space for a truck",
        "body": "If a tow truck, moving truck or delivery needs room at the curb in a residential area, Palo Alto Parking Enforcement will post temporary no parking signs when you call 650-329-2258 and leave the details. In commercial areas the request goes to Development Services at 650-329-2496. This helps on narrow streets where a flatbed needs a clear stretch to load.",
        "source": {
          "label": "City of Palo Alto parking",
          "url": "https://www.paloalto.gov/Departments/Transportation/Parking"
        }
      },
      {
        "title": "Truck routes and wide loads",
        "body": "Trucks are told to stay on the nearest truck route and to enter the city from 101 by San Antonio Road, from 280 by Page Mill Road, or along El Camino Real or Alma Street. Oversized vehicles need a city wide load permit under Municipal Code chapter 10.48. The city notes it does not control oversized moves on El Camino Real, 101, 280 or the Page Mill, Oregon and Foothill expressways, which fall to other agencies.",
        "source": {
          "label": "Palo Alto wide load permits",
          "url": "https://www.paloalto.gov/Departments/Transportation/Apply-for-a-Wide-Load-Permit"
        }
      },
      {
        "title": "Caltrain station parking",
        "body": "At the Palo Alto and California Avenue stations, Caltrain's rules apply: vehicles must fit in one space, oversized vehicles are not allowed and multi day parking is not permitted. A car that fails in the lot should be moved the same day.",
        "source": {
          "label": "Caltrain parking",
          "url": "https://www.caltrain.com/rider-information/parking"
        }
      },
      {
        "title": "If you break down on 101 or 280",
        "body": "Dial 511 and say \"Freeway Assist\" for a breakdown that is not an emergency. During weekday patrol hours a Freeway Service Patrol truck may reach you first; it helps for free and will move the car off the freeway if it cannot be restarted, but only to a nearby safe spot. We take it from that spot to wherever the repair will happen.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    commonScenarios: [
      "Electric cars that will not charge or shift out of park",
      "Cars that will not start in downtown garages",
      "Stalls on Oregon Expressway and Embarcadero Road",
      "Breakdowns on 101 near the San Antonio Road exit",
      "Contractor trucks and equipment at home building sites",
      "Tows to dealers and body shops on the Peninsula"
    ],
    responseNote: "Palo Alto is covered from Redwood City. Response time usually starts at about 15 minutes for the north end of town and can be shorter when a truck is nearby. South Palo Alto, the foothills along 280 and the hours around school and commute traffic take longer. Dispatch gives you a real estimate on the phone. It is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "My Tesla is locked in park with a dead 12 volt battery. Can you still load it?",
        "a": "Yes. Tell dispatch the model and year. The driver brings what is needed to power the car enough to release it, or uses wheel skates to slide it onto the flatbed."
      },
      {
        "q": "Do you tow from the streets around Stanford?",
        "a": "Yes. Give us the street or the lot name and any permit gate we need to pass. Campus lots have their own rules, so stay with the car if you can."
      },
      {
        "q": "Can a flatbed get into the downtown Palo Alto garages?",
        "a": "Usually not, because of the height. Tell us the garage and level and we will bring low clearance equipment to move the car to the street, then load it there."
      },
      {
        "q": "How do I keep the curb clear so the tow truck can load on my narrow street?",
        "a": "For a planned move, call Palo Alto Parking Enforcement at 650-329-2258 and ask for temporary no parking signs. For an urgent tow, the driver works with the space available."
      },
      {
        "q": "Do you serve Los Altos and Los Altos Hills?",
        "a": "Yes. They are next to Palo Alto and we tow there regularly, including long private driveways in the hills."
      },
      {
        "q": "Can you bring an excavator to a job site in Palo Alto?",
        "a": "Yes. Give us the machine's weight and dimensions. Standard sizes can usually go on the truck routes right away; oversized loads need a city permit first."
      }
    ],
    primaryKeyword: "palo alto towing",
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
    testimonials: [
      { name: "Alexandra P.", neighborhood: "Old Palo Alto", vehicle: "Porsche 911", quote: "They brought boards without me asking. That is the attention to detail you want." },
      { name: "Daniel K.", neighborhood: "Barron Park", vehicle: "Lucid Air", quote: "Tow mode walk-through on the phone — driver knew the sequence cold." },
      { name: "Rita S.", neighborhood: "Midtown", vehicle: "Lexus RX", quote: "Professional, quiet, fast. Felt more like concierge than towing." },
    ],
    signatureColor: "orange",
  },
  {
    ...baseCity("burlingame", "Burlingame"),
    heroKicker: "Covered from our San Mateo yard on 1st Avenue",
    metaTitle: "Burlingame Towing | 24/7 Flatbed and Tow Trucks | Heavy Haulers",
    metaDescription: "Towing in Burlingame from Heavy Haulers' San Mateo yard. Flatbeds for cars and EVs, wreckers for vans and trucks, on 101, El Camino Real and the Bayfront. Call for a quote.",
    h1: "Burlingame Towing, From the Bayfront Hotels to the Hills",
    heroSubhead: "Cars, EVs, shuttles and trucks towed in Burlingame by a crew based in the next city south.",
    localIntro: "Burlingame is small, but it packs in a lot: the hotel strip on the Bayfront across from the airport, the auto dealers and shops along Rollins Road and California Drive, two downtown districts and quiet streets running up to Skyline. Heavy Haulers covers the city from 403 1st Avenue in downtown San Mateo, a few minutes away by El Camino Real or 101. Call with your location, the vehicle and where it needs to go, and dispatch will send the right truck and tell you how long it should take.",
    neighborhoodIntro: "We tow everywhere in Burlingame: Burlingame Avenue and Broadway, Easton Addition, Burlingame Park, Lyon Hoag, Mills Estates, the hills, the Rollins Road industrial area and the Bayfront, plus Hillsborough and the 101 and 280 ramps on either side.",
    confidencePoints: [
      {
        "title": "A yard one city away",
        "body": "Our San Mateo trucks reach Burlingame by El Camino Real or 101 without crossing a bridge or a county line."
      },
      {
        "title": "Easy on nice cars",
        "body": "A flatbed is standard for low, electric and all wheel drive vehicles, with soft straps on the wheels rather than hooks on the frame."
      },
      {
        "title": "Clear before we start",
        "body": "You hear the price and the time estimate from dispatch first, and nothing moves until you agree."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "The usual choice in Burlingame for electric cars, sports cars and anything headed to a dealer on the Rollins Road or California Drive auto rows.",
        "imageId": "light_luxury_flatbed",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and SUVs from a meter on Burlingame Avenue, a hotel lot on Airport Boulevard or a driveway in the hills, taken where you want them.",
        "imageId": "light_suv_tree_lined"
      },
      {
        "title": "Medium duty towing",
        "body": "Hotel and airport shuttles, parcel vans and service trucks that work the Bayfront and the industrial streets near the freeway.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Motor coaches, tractor trailers and motorhomes on 101, including buses that break down on the way to or from the airport.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Machinery for building sites and landscaping jobs moved in and out by lowboy, timed around the school and commute hours on residential streets.",
        "imageId": "heavy_cat_dozer_golden_hour"
      }
    ],
    commercialIntro: "Shuttle operators, dealers and contractors use us in Burlingame for vehicles that cannot wait. A van or coach that fails near the hotels often has passengers and a schedule attached, so tell dispatch how many people are aboard and whether another vehicle is coming for them. For trucks, give the weight and the cargo, and keep in mind that several main streets here have no curb parking at all, which limits where a disabled truck can sit.",
    localGuide: [
      {
        "title": "Getting a release from Burlingame Police",
        "body": "A car towed in Burlingame stays at the tow yard until you bring a release from the police department. You must be the registered owner, show a valid driver's license, have current registration and have paid any outstanding parking tickets. If the registration cannot be brought current, the city asks for a DMV moving pass. Releases are issued at 1111 Trousdale Drive, 24 hours a day, every day. If the car was reported stolen to another agency, get that agency's release first. We can tow the car from the yard once you have the paperwork.",
        "source": {
          "label": "Burlingame Police vehicle releases",
          "url": "https://www.burlingame.org/539/Towed-Stolen-Vehicle-Releases"
        }
      },
      {
        "title": "Streets where you cannot stop at all",
        "body": "Burlingame's municipal code bans parking at any time on a list of streets that includes El Camino Real, Bayshore Boulevard, Anza Boulevard and Airport Boulevard from Broadway to past Beach Road. A car that dies on one of them is in a no parking zone from the first minute, so it is worth calling right away instead of leaving it for later.",
        "source": {
          "label": "Burlingame Municipal Code 13.36",
          "url": "https://ecode360.com/44511566"
        }
      },
      {
        "title": "Street sweeping changes with the season",
        "body": "The city sweeps every week from October through March and every other week from April through September, and it asks residents to move cars off the street the morning of the sweep or the night before. If yours does not run, we can shift it to your driveway or take it to a shop.",
        "source": {
          "label": "Burlingame street sweeping program",
          "url": "https://www.burlingame.org/920/Street-Sweeping-Program"
        }
      },
      {
        "title": "Parking at the Caltrain stations",
        "body": "Caltrain lots are for day use. The railroad's rules say a vehicle must fit in a single space, oversized vehicles are not allowed and multi day parking is not permitted. That applies at the Burlingame and Broadway stations as it does elsewhere on the line.",
        "source": {
          "label": "Caltrain parking",
          "url": "https://www.caltrain.com/rider-information/parking"
        }
      },
      {
        "title": "Trouble on 101",
        "body": "If you stall on the 101 shoulder on a weekday between 5:30 a.m. and 7:30 p.m., dial 511 and ask for Freeway Assist to reach the Freeway Service Patrol; if you are stopped in a traffic lane, call 911. The patrol is free but only takes you off the freeway. The trip from there to a garage is where we come in.",
        "source": {
          "label": "511.org Freeway Service Patrol",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    commonScenarios: [
      "Cars that will not start in hotel lots on the Bayfront",
      "Stalls on 101 near the Broadway interchange",
      "Dealer and service department transfers",
      "Airport shuttles that break down mid route",
      "Flat or dead cars on Burlingame Avenue",
      "Cars on steep driveways in the hills and Hillsborough"
    ],
    responseNote: "Burlingame calls are run from our San Mateo yard. Response time usually starts at about 15 minutes and can be less when a truck is already on El Camino Real or 101. The hills near Skyline and jobs that need a heavy wrecker take longer. Dispatch gives you the estimate up front, and it is an estimate, not a guarantee.",
    faqs: [
      {
        "q": "I am staying at a Bayfront hotel and my car will not start. Can you come to the hotel lot?",
        "a": "Yes. Tell us the hotel name and where in the lot or garage the car is parked. If it is in a garage, the posted height at the entrance helps us pick the equipment."
      },
      {
        "q": "Can you take my car to a dealer on Rollins Road after hours?",
        "a": "Yes. Most dealers have a night drop. Tell us which one, and leave the key the way the dealer asks."
      },
      {
        "q": "Do you serve Hillsborough too?",
        "a": "Yes. Hillsborough is covered by the same San Mateo trucks. Long or gated driveways are fine; just give us the gate code or meet the driver."
      },
      {
        "q": "My car broke down on El Camino Real where there is no parking. How fast should I call?",
        "a": "Right away. Parking is prohibited on El Camino Real in Burlingame at all times, so the car is at risk of a ticket or a police tow as long as it sits there."
      },
      {
        "q": "Can you tow a hotel shuttle or a small bus?",
        "a": "Yes. Shuttle vans and cutaway buses are medium duty work. Tell us the passenger count and whether the wheelchair lift is deployed."
      },
      {
        "q": "Where do Burlingame Police issue vehicle releases at night?",
        "a": "At the police station on Trousdale Drive, which the city says issues them 24 hours a day. After you have it, we can meet you at the tow yard if the car needs to be towed out."
      }
    ],
    primaryKeyword: "burlingame towing",
    images: { hero: img("light_suv_tree_lined"), services: [img("light_luxury_flatbed"), img("light_rivian_ev"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "san-mateo", anchorBlurb: "Hillsdale & 92 interchange" },
      { slug: "redwood-city", anchorBlurb: "Seaport & downtown RC" },
      { slug: "palo-alto", anchorBlurb: "Stanford & Sand Hill" },
      { slug: "menlo-park", anchorBlurb: "Willow Rd & Sand Hill offices" },
      { slug: "south-san-francisco", anchorBlurb: "SFO / 101 southbound" },
      { slug: "daly-city", anchorBlurb: "Skyline & BART-adjacent" },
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
    heroKicker: "Covered from our Redwood City yard on Marshall Street",
    metaTitle: "Menlo Park Towing | 24/7 Flatbed and Tow Service | Heavy Haulers",
    metaDescription: "Heavy Haulers tows cars, EVs, vans and trucks in Menlo Park from our Redwood City yard. Downtown, Belle Haven, Sand Hill Road and the Dumbarton approach. Call for a quote.",
    h1: "Towing in Menlo Park, From Sand Hill Road to the Bayfront",
    heroSubhead: "Flatbeds for cars and EVs and wreckers for work trucks, sent from the next city up El Camino Real.",
    localIntro: "Menlo Park stretches from the office parks on Sand Hill Road, through downtown and the Caltrain station, to Belle Haven and the Bayfront campuses at the foot of the Dumbarton Bridge. Heavy Haulers covers all of it from 1320 Marshall Street in Redwood City, about three miles up El Camino Real. When you call, a dispatcher takes the location, the vehicle and the destination, then sends a flatbed or a wrecker and tells you roughly when to expect it.",
    neighborhoodIntro: "We tow across Menlo Park, including downtown, Allied Arts, the Willows, Linfield Oaks, Sharon Heights, Belle Haven and the Bayfront, and in Atherton and East Palo Alto on either side. We also work the 101 and 280 freeway segments and the Bayfront Expressway approach to the bridge.",
    confidencePoints: [
      {
        "title": "Three miles up the road",
        "body": "The Redwood City yard is close enough that most Menlo Park calls are a single drive down El Camino Real or 101."
      },
      {
        "title": "Flatbed by default",
        "body": "Menlo Park has a lot of electric and all wheel drive cars, so a flatbed is what we send unless you tell us otherwise."
      },
      {
        "title": "Open all night",
        "body": "Dispatch answers at any hour, which matters in a city where a car left on the street overnight can be ticketed."
      }
    ],
    serviceHighlights: [
      {
        "title": "Flatbed and EV towing",
        "body": "Electric cars from home chargers in the Willows, office garages on Sand Hill Road and campus lots on the Bayfront, carried flat to a service center or body shop.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Light duty towing",
        "body": "Cars and SUVs from Santa Cruz Avenue, the Caltrain lot or the side of Willow Road, taken to the shop, dealer or address you choose.",
        "imageId": "light_suv_tree_lined"
      },
      {
        "title": "Medium duty towing",
        "body": "Contractor trucks, delivery vans and employee shuttles, common on Middlefield Road, Marsh Road and around the Bayfront campuses.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy duty towing",
        "body": "Trucks and buses on 101 and on the Bayfront Expressway heading for the Dumbarton Bridge, including loaded tractor trailers.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Equipment transport",
        "body": "Excavators, lifts and other machinery for home rebuilds and campus construction, delivered and picked up by lowboy.",
        "imageId": "heavy_wheel_loader"
      }
    ],
    commercialIntro: "Builders, landscapers and shuttle operators make up most of our commercial work in Menlo Park. If a truck breaks down on a residential street, remember the overnight parking ban applies to every vehicle, work trucks included, so it should be moved the same day. Give dispatch the weight and what the truck is carrying and we will send a wrecker that can handle it.",
    localGuide: [
      {
        "title": "No street parking from 2 to 5 a.m.",
        "body": "Menlo Park prohibits parking any vehicle between 2 a.m. and 5 a.m., every day, on streets in a residential zone, within 300 feet of one, or in a public parking lot, including park lots. Residents can get overnight permits, but those are not valid in public lots. A car that dies in the evening and sits at the curb until morning can be cited, so many of our Menlo Park calls are simply moving a car off the street into a driveway or to a shop before 2 a.m.",
        "source": {
          "label": "Menlo Park parking permits",
          "url": "https://www.menlopark.gov/Government/Departments/Police/Parking-permits"
        }
      },
      {
        "title": "If Menlo Park Police towed your car",
        "body": "The tow company cannot release the vehicle until you have a release form from the police department. Releases are given in person to the registered owner at the police lobby, 701 Laurel Street. Bring current registration, proof of insurance and a licensed driver. If the tow was for unpaid tickets, pay them first and bring proof. You can reach the Records Unit at 650-330-6310, and you can ask the department for a hearing on whether the tow was valid.",
        "source": {
          "label": "Menlo Park vehicle releases",
          "url": "https://www.menlopark.gov/Government/Departments/Police/Police-Records/Vehicle-releases"
        }
      },
      {
        "title": "Express lanes on 101",
        "body": "The San Mateo County express lanes on 101 run for 22 miles from the Santa Clara County line to I-380 and operate Monday through Friday from 5 a.m. to 8 p.m. Outside those hours they are open to everyone at no charge. During those hours traffic in the left lanes moves fast next to slower lanes, one more reason to get a failing car to the right shoulder if you can.",
        "source": {
          "label": "City of Menlo Park, 101 Express Lanes",
          "url": "https://www.menlopark.gov/News-articles/Transportation-news/20230306-San-Mateo-101-Express-Lanes-now-open"
        }
      },
      {
        "title": "Stalled near the Dumbarton Bridge",
        "body": "For a breakdown that is not an emergency, dial 511 and say \"Freeway Assist\". The operator works out where you are and who should respond, and on the regional bridges that response comes from Caltrans. Bridge crews clear the span; they do not take the car to a repair shop. Once the vehicle is off the bridge, we can pick it up.",
        "source": {
          "label": "511 Freeway Assist",
          "url": "https://511.org/511phone/assist"
        }
      },
      {
        "title": "The Caltrain lot is not for overnight",
        "body": "Caltrain does not permit multi day parking in its lots and does not allow oversized vehicles. If your car will not start when you step off the train in Menlo Park, have it moved that evening.",
        "source": {
          "label": "Caltrain parking",
          "url": "https://www.caltrain.com/rider-information/parking"
        }
      }
    ],
    commonScenarios: [
      "Cars that need to be off the street before the 2 a.m. parking ban",
      "Electric cars that will not wake up in a home garage",
      "Stalls on Willow Road and the Bayfront Expressway",
      "Breakdowns on 101 near Marsh Road",
      "Contractor trucks down at a job site",
      "Cars that will not start at the Caltrain station"
    ],
    responseNote: "Menlo Park is served from our Redwood City yard. Response time usually starts at about 15 minutes and can be shorter when a truck is already working along El Camino Real. Sharon Heights, the Bayfront at commute time and heavy duty jobs take longer. Dispatch gives you an estimate on the call, and it remains an estimate rather than a guarantee.",
    faqs: [
      {
        "q": "My car broke down tonight and I cannot leave it on the street. Can you move it to my driveway?",
        "a": "Yes. Short moves like that are routine in Menlo Park because of the 2 to 5 a.m. parking ban. Tell us if the driveway is steep or narrow."
      },
      {
        "q": "Do you tow from office garages on Sand Hill Road?",
        "a": "Yes. Give us the building address, the garage level and the posted clearance. Most of those garages need low clearance equipment to bring the car up to the street."
      },
      {
        "q": "Can you reach a car stopped on the Bayfront Expressway?",
        "a": "Yes. Tell dispatch which direction you were going and the nearest cross street, such as Willow Road or University Avenue. If you are on the bridge itself, Caltrans responds first."
      },
      {
        "q": "Do you cover Atherton and East Palo Alto?",
        "a": "Yes. Both border Menlo Park and are reached by the same Redwood City trucks."
      },
      {
        "q": "Where do I go for a vehicle release in Menlo Park?",
        "a": "The police lobby at 701 Laurel Street, in person, as the registered owner. Take registration, insurance and a licensed driver. Afterward we can tow the car from the yard if needed."
      },
      {
        "q": "Can you deliver my Tesla to the service center?",
        "a": "Yes. Tell us which service center has your appointment and whether the car can be put in transport mode from the screen or the app."
      }
    ],
    primaryKeyword: "menlo park towing",
    images: { hero: img("light_suv_tree_lined"), services: [img("light_rivian_ev"), img("light_luxury_flatbed"), img("light_suv_highway")], finalCta: img("light_ram_truck") },
    relatedCities: [
      { slug: "palo-alto", anchorBlurb: "Stanford & University Ave" },
      { slug: "redwood-city", anchorBlurb: "Seaport & downtown RC" },
      { slug: "san-mateo", anchorBlurb: "Hillsdale & 92 bridge" },
      { slug: "mountain-view", anchorBlurb: "Shoreline & 101 south" },
      { slug: "sunnyvale", anchorBlurb: "Lawrence Expressway & 101" },
      { slug: "burlingame", anchorBlurb: "Broadway & Rollins" },
    ],
    testimonials: [
      { name: "Ethan W.", neighborhood: "Allied Arts", vehicle: "Tesla Model X", quote: "Tight turnaround at the office — they still made it look easy." },
      { name: "Sophie M.", neighborhood: "Sharon Heights", vehicle: "Range Rover", quote: "Steep driveway, zero drama. Dispatcher checked in twice unprompted." },
      { name: "Brian C.", neighborhood: "Belle Haven", vehicle: "Chevy Express", quote: "Commercial van, right-sized truck. Rare competence." },
    ],
    signatureColor: "warning",
  },
];
