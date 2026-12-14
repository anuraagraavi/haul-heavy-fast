import type { LandingImageId } from "../../landingImages";
import { countyHubInfo, cityToCounty, GEO } from "../_shared";
import type { LocationData } from "../types";

const img = (id: LandingImageId) => id;

const slug = "stockton";
const display = "Stockton";
const cs = cityToCounty[slug]!;
const info = countyHubInfo[cs];

export const stocktonLocation: LocationData = {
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
  heroKicker: "Dispatched from our yard on North Wilson Way",
  metaTitle: "Stockton Towing | 24/7 Car and Heavy Duty | Heavy Haulers",
  metaDescription: "24/7 towing in Stockton from the Heavy Haulers yard on North Wilson Way. Cars, EVs, work trucks, semis and equipment on I-5, Highway 99 and the Crosstown Freeway.",
  h1: "Stockton Towing for I-5, Highway 99 and the Whole City",
  heroSubhead: "Tow trucks for cars and pickups and heavy wreckers for big rigs, based in Stockton and answering around the clock.",
  localIntro: "Heavy Haulers covers Stockton and the surrounding part of San Joaquin County from 3990 N Wilson Way, on the east side of the city near Highway 99. Stockton is a freight town: I-5 and Highway 99 run north and south through it, the Crosstown Freeway ties them together, and the Port of Stockton brings in a steady flow of trucks. We tow those trucks, and we tow the family cars, pickups and farm vehicles that share the road with them.",
  neighborhoodIntro: "We tow throughout Stockton, north to Eight Mile Road and south past Weston Ranch and the airport, including downtown, the Miracle Mile, Lincoln Village, Brookside and the March Lane and Hammer Lane corridors. We pick up on I-5, Highway 99 and Highway 4 and deliver to shops in Stockton, Lodi, Lathrop, Manteca or farther.",
  confidencePoints: [
    {
      "title": "A yard in Stockton",
      "body": "Trucks are kept on North Wilson Way, close to Highway 99 and a short run down the Crosstown Freeway to I-5."
    },
    {
      "title": "Built for freight",
      "body": "Heavy wreckers and trailers handle tractors, reefers, flatbeds and farm and construction equipment, not only passenger cars."
    },
    {
      "title": "Answering all night",
      "body": "Dispatch picks up at any hour, which matters on a highway where trucks run all night."
    }
  ],
  serviceHighlights: [
    {
      "title": "Heavy duty towing and recovery",
      "body": "Tractor trailers, refrigerated trucks and other heavy vehicles on I-5 and Highway 99, including loaded trucks and recoveries after a crash.",
      "imageId": "heavy_semi_reefer",
      "featured": true
    },
    {
      "title": "Light duty and flatbed towing",
      "body": "Cars, SUVs and pickups from homes, parking lots and the freeway shoulder, towed to the shop or address you choose.",
      "imageId": "light_suv_highway"
    },
    {
      "title": "EV towing",
      "body": "Electric and all wheel drive vehicles ride on a flatbed with no wheels on the road.",
      "imageId": "light_luxury_flatbed"
    },
    {
      "title": "Medium duty towing",
      "body": "Box trucks, service trucks, delivery vans and buses from warehouses and business parks around the city.",
      "imageId": "medium_commercial_truck_recovery"
    },
    {
      "title": "Equipment transport",
      "body": "Tractors, loaders, forklifts and construction machines hauled by lowboy between farms, yards and job sites.",
      "imageId": "heavy_wheel_loader"
    }
  ],
  commercialIntro: "Carriers running I-5 and Highway 99 call us when a tractor or trailer is down near Stockton. Tell dispatch the mile marker or nearest exit, the gross weight, what you are hauling and whether a reefer unit needs to keep running. For moves in and out of the port area and the industrial streets, the City of Stockton publishes a truck route map, and we plan heavy tows on those routes.",
  localGuide: [
    {
      "title": "Freeway help on I-5, 99 and the Crosstown",
      "body": "San Joaquin County's Freeway Service Patrol covers I-5 and Highway 99 through Stockton and Highway 4 between them, Monday through Friday from 5:30 to 9:30 a.m. and 2:30 to 6:30 p.m. Call 511. The patrol can give you a gallon of gas, a jump start, radiator water or a tire change, or tow you to a safe drop location approved by CHP. It will not tow you home or to a repair shop and it does not tow motorcycles. Outside commute hours, and for the trip to a shop, you need a tow company.",
      "source": {
        "label": "San Joaquin Council of Governments, Freeway Service Patrol",
        "url": "https://www.sjcog.org/143/Freeway-Service-Patrol"
      }
    },
    {
      "title": "If your vehicle was towed by police",
      "body": "For a tow ordered by Stockton Police, start with the department's non emergency line at (209) 937-8377 and ask what is needed for a release. Tows from the freeway are usually ordered by CHP's Stockton Area office instead. Either way, state law lets the owner ask the agency that ordered the tow for a hearing within 10 days of the date on the notice. Once the vehicle is released, we can tow it from the storage yard if it will not run.",
      "source": {
        "label": "Stockton Police Department contacts",
        "url": "https://www.stocktonca.gov/services/police_department/contact_us.php"
      }
    },
    {
      "title": "The 72 hour street rule",
      "body": "Stockton's municipal code allows a vehicle to be removed after it has been parked on a street for 72 hours or more in a row. The city can also tow from streets posted for cleaning or construction when signs go up at least 24 hours ahead. If a car or truck has broken down at the curb, get it moved before either one applies.",
      "source": {
        "label": "Stockton Municipal Code 10.16.020",
        "url": "https://ecode360.com/43685156"
      }
    },
    {
      "title": "Tule fog season",
      "body": "From fall through early spring the Central Valley gets dense tule fog. Caltrans advises slowing down, using low beams and not stopping on the freeway shoulder if you can avoid it. If your vehicle is failing in fog, try to reach an exit or a rest area before you stop, then call us with the exit name.",
      "source": {
        "label": "Caltrans fog safety advisory",
        "url": "https://dot.ca.gov/caltrans-near-me/district-3/d3-news/d3-news-release-23-137"
      }
    }
  ],
  commonScenarios: [
    "Tractor trailer breakdowns on I-5 and Highway 99",
    "Blown tires and overheating in summer heat",
    "Collision tows from March Lane and Hammer Lane",
    "Trucks down near the port and warehouse districts",
    "Cars that will not start at home or at work",
    "Farm and construction equipment moves"
  ],
  responseNote: "Stockton trucks roll from North Wilson Way. Response time usually starts at about 15 minutes and can be shorter if a truck is already out near you. Stockton covers a lot of ground, so calls at the north and south ends of the city, calls out in the county and heavy duty jobs take longer, and fog slows everyone down. Dispatch gives an estimate when you call; it is not a guaranteed arrival time.",
  faqs: [
    {
      "q": "Do you tow semis on I-5 and Highway 99 near Stockton?",
      "a": "Yes. Heavy wreckers are dispatched from our Stockton yard. Have the mile marker or exit, direction, weight and load ready."
    },
    {
      "q": "Can you pick up a truck at the Port of Stockton?",
      "a": "Yes, as long as the port or the terminal operator lets the tow truck in. Tell us the gate and any escort or check in steps the terminal requires."
    },
    {
      "q": "Do you tow out to Lodi, Lathrop or Manteca?",
      "a": "Yes. We deliver to shops and yards across San Joaquin County and into the Bay Area. Ask dispatch for a quote to your destination."
    },
    {
      "q": "How do I reach Stockton Metropolitan Airport if my car is stuck there?",
      "a": "Just tell us you are at the airport on South Airport Way and which lot you are in. Drivers reach it from Highway 99 at Arch Road or from I-5 at French Camp Road."
    },
    {
      "q": "Can you tow a car that broke down in the fog?",
      "a": "Yes. If you can, get to an exit or a rest area before stopping, then call with the exit name. Stay in the vehicle with your seat belt on if you are on the shoulder."
    }
  ],
  primaryKeyword: "stockton towing",
  images: {
    hero: img("heavy_semi_reefer"),
    services: [img("light_suv_highway"), img("medium_commercial_truck_recovery"), img("light_rivian_ev")],
    finalCta: img("light_ram_truck"),
  },
  relatedCities: [
    { slug: "antioch", anchorBlurb: "CA-4 west toward Contra Costa" },
    { slug: "livermore", anchorBlurb: "Altamont / 580 toward Bay Area" },
    { slug: "pleasanton", anchorBlurb: "680 south Tri-Valley" },
    { slug: "concord", anchorBlurb: "680 toward Central CC" },
    { slug: "fremont", anchorBlurb: "Dumbarton / 880 corridor" },
    { slug: "san-jose", anchorBlurb: "South Bay via 580/680" },
  ],
  relatedGuides: [
    { slug: "stockton-towing-dispatch-checklist", title: "Stockton towing dispatch checklist" },
    { slug: "semi-truck-breakdown-highway-guide", title: "Semi truck highway breakdown guide" },
  ],
  testimonials: [
    { name: "Raul V.", neighborhood: "Lincoln Village", vehicle: "Freightliner Cascadia", quote: "Port gate codes, escort timing — they did not waste my clock." },
    { name: "Kimberly S.", neighborhood: "Brookside", vehicle: "Tesla Model 3", quote: "99 was crawling — dispatcher still beat the ETA window." },
    { name: "Darnell J.", neighborhood: "March Lane", vehicle: "RAM 2500", quote: "Straight talk, right truck, fast load. That is the whole job." },
  ],
  signatureColor: "blue",
};
