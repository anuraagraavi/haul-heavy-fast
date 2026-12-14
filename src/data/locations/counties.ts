import { countyHubInfo, GEO } from "./_shared";
import type { LocationData } from "./types";

export const countyHubLocations: LocationData[] = [
  {
    slug: "san-mateo-county",
    kind: "county-hub",
    url: "/locations/san-mateo-county",
    county: "San Mateo County",
    countySlug: "san-mateo-county",
    state: "CA",
    phone: countyHubInfo["san-mateo-county"].phone,
    nearestHub: countyHubInfo["san-mateo-county"].hub,
    geo: GEO["san-mateo-county"]!,
    primaryKeyword: "san mateo county towing",
    city: "San Mateo County",
    heroKicker: "Peninsula towing with 24/7 dispatch",
    metaTitle: "San Mateo County Towing & Recovery | Heavy Haulers",
    metaDescription: "Towing, EV flatbed service and commercial vehicle recovery in San Mateo County. Call Peninsula dispatch with your pickup location and vehicle details.",
    h1: "San Mateo County Towing & Recovery",
    heroSubhead: "Car, EV and commercial vehicle towing across the Peninsula, coordinated through our Brisbane, San Mateo and Redwood City hubs.",
    neighborhoodIntro: "Our San Mateo County coverage includes the northern Peninsula, bayside communities and coastside pickups. Tell us which side of the hills you are on, rather than relying on a nearby city name alone. A pickup near the coast can need a different approach from one beside the bay. Palo Alto is in Santa Clara County; we serve it too, with its own city guide linked from our locations directory.",
    localIntro: "A county page is useful when you know the general area but not which city you have stopped in. On the Peninsula, a freeway exit, a garage entrance or a coastside junction can give dispatch more useful information than a postal address. Heavy Haulers provides towing for passenger cars, SUVs, electric vehicles, work trucks and heavier commercial vehicles. For a pickup between cities, send a map pin and describe the road or property entrance. We use that information to discuss the equipment and destination before arranging the tow.",
    commercialIntro: "For a Peninsula delivery van, box truck or equipment move, describe the vehicle and load separately. A truck that can roll onto a flatbed is a different job from a loaded unit with a damaged axle. Give us the approximate weight, overall height, whether the cargo can stay aboard and the receiving site’s access instructions. We offer medium-duty and heavy-duty towing, recovery and heavy equipment transport as well as light vehicle service. Commercial accounts are available with billing on file and one number for drivers to call; each pickup is assessed individually.",
    responseNote: "Peninsula response time is typically around 15 minutes when a suitable truck is nearby, and can be under 15 minutes based on proximity. Your exact location, the vehicle and the required equipment affect that estimate. Coastside travel, bridge traffic and restricted property access can mean a longer wait. Call with the pickup pin so we can discuss your situation rather than treating the whole county as one short drive. This is an estimate, not a guaranteed arrival time.",
    confidencePoints: [
      {
        "title": "A clear Peninsula pickup",
        "body": "Share the garage entrance, highway direction or coastside junction. The nearest mailing city does not always identify the easiest access."
      },
      {
        "title": "EV and low-clearance planning",
        "body": "Tell us the model, battery condition and garage height. We discuss loading requirements before choosing a truck."
      },
      {
        "title": "Commercial vehicles stay in scope",
        "body": "Vans, medium-duty trucks and heavy vehicles are part of our service. Weight and wheel condition help define the recovery plan."
      }
    ],
    commonScenarios: [
      "An EV that will not enter tow mode in a Peninsula parking garage",
      "A work van needing transport from a bayside business property",
      "A disabled vehicle on a coastside road with limited space to load"
    ],
    serviceHighlights: [
      {
        "title": "Passenger cars and EV flatbeds",
        "body": "For a Peninsula garage pickup, give us the entry height and the vehicle’s position. Let dispatch know if the wheels are locked or the vehicle cannot power on.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Work vans and medium-duty trucks",
        "body": "Delivery and contractor vehicles need enough detail to choose the equipment: height, weight, cargo and access to the loading area.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy towing and equipment transport",
        "body": "Discuss a disabled commercial vehicle or equipment move with dispatch, including load dimensions and the destination’s unloading arrangements.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    localGuide: [
      {
        "title": "Check county roads before a coastside pickup",
        "body": "San Mateo County Public Works publishes temporary and longer-term county road closures. Check its current page when arranging a coastside or unincorporated-area pickup, and tell dispatch about any closure near the vehicle. This is a county-road resource, not a complete list of city-street or state-highway conditions.",
        "source": {
          "label": "San Mateo County road closures",
          "url": "https://www.smcgov.org/publicworks/county-road-closures"
        }
      },
      {
        "title": "Oversize transport on unincorporated county roads",
        "body": "The county requires a transportation permit for oversize or overweight vehicles operating within the right-of-way in its unincorporated districts. Give dispatch the load dimensions and intended destination early. The county’s permit scope should not be confused with approval for every city street or state highway.",
        "source": {
          "label": "San Mateo County transportation permits",
          "url": "https://www.smcgov.org/publicworks/transportation-permit"
        }
      }
    ],
    faqs: [
      {
        "q": "Can you collect a vehicle from the San Mateo coastside?",
        "a": "We serve San Mateo County, including coastside pickups. Send the exact pin, road width and vehicle condition so dispatch can assess access and an appropriate truck. Do not assume the timing will match a bayside pickup."
      },
      {
        "q": "Is Palo Alto part of this county service page?",
        "a": "Palo Alto is in Santa Clara County. It is still in our service area; use our Palo Alto page for local information. This geographical distinction does not change the approved dispatch number for that city."
      },
      {
        "q": "What if a Peninsula police agency ordered the tow?",
        "a": "Contact the agency that ordered it and the storage operator to confirm release requirements. A new tow request to Heavy Haulers does not release an impounded vehicle. If you need transport after release, arrange collection once access is authorized."
      },
      {
        "q": "What should I send for a garage pickup near the airport?",
        "a": "Share the property name, entry point, level, height limit and vehicle position. Say whether it is a public garage or controlled-access property. Dispatch needs permission and access details; proximity to SFO does not imply unrestricted airport access."
      }
    ],
    relatedCities: [
      {
        "slug": "san-mateo",
        "anchorBlurb": "City towing and local pickup guidance"
      },
      {
        "slug": "redwood-city",
        "anchorBlurb": "Vehicle release and city service details"
      },
      {
        "slug": "daly-city",
        "anchorBlurb": "Northern Peninsula towing information"
      },
      {
        "slug": "burlingame",
        "anchorBlurb": "Garage and local road pickup guidance"
      },
      {
        "slug": "south-san-francisco",
        "anchorBlurb": "Commercial and passenger vehicle towing"
      },
      {
        "slug": "menlo-park",
        "anchorBlurb": "Bayside and neighborhood pickup guidance"
      }
    ],
    images: { hero: ("light_suv_tree_lined"), services: [("light_luxury_flatbed"), ("light_rivian_ev"), ("medium_att_service_truck")], finalCta: ("light_suv_highway") },
    testimonials: [
      { name: "Rebecca T.", neighborhood: "San Mateo", vehicle: "Tesla Model Y", quote: "County dispatch routed the closest hub — faster than I expected on 92." },
      { name: "Mark D.", neighborhood: "Burlingame", vehicle: "Mercedes Sprinter", quote: "Fleet van, right GVWR questions, right truck. Clean invoice." },
      { name: "Anita L.", neighborhood: "Menlo Park", vehicle: "BMW iX", quote: "White-glove flatbed discipline — rare and appreciated." },
    ],
    signatureColor: "orange",
  },
  {
    slug: "alameda-county",
    kind: "county-hub",
    url: "/locations/alameda-county",
    county: "Alameda County",
    countySlug: "alameda-county",
    state: "CA",
    phone: countyHubInfo["alameda-county"].phone,
    nearestHub: countyHubInfo["alameda-county"].hub,
    geo: GEO["alameda-county"]!,
    primaryKeyword: "alameda county towing",
    city: "Alameda County",
    heroKicker: "East Bay towing for drivers and businesses",
    metaTitle: "Alameda County Towing & Recovery | Heavy Haulers",
    metaDescription: "Alameda County towing for cars, EVs, work trucks and heavy vehicles. Hayward and San Leandro dispatch, practical pickup guidance and city service links.",
    h1: "Alameda County Towing & Recovery",
    heroSubhead: "From urban East Bay pickups to Tri-Valley vehicle transport, our Hayward and San Leandro hubs coordinate light, medium and heavy-duty service.",
    neighborhoodIntro: "Alameda County includes dense bayside streets and inland Tri-Valley communities. An Oakland pickup and a Livermore pickup should not be treated as the same journey. We serve both, along with the cities linked below. Tell us whether the vehicle is on a freeway, in a business yard, on a hillside street or inside a parking structure. That distinction helps us plan access without asking you to work out a dispatch boundary.",
    localIntro: "The same county can contain a passenger car outside a Berkeley home, a delivery truck in a Hayward yard and a disabled vehicle on an inland commute. Heavy Haulers handles each as a vehicle-specific job, not simply a county address. Our service includes flatbed towing, EV transport, medium-duty towing, heavy-duty recovery and heavy equipment transport. Give dispatch a pickup pin, the vehicle’s condition and a destination. For private industrial property, include the gate or dock entrance and a site contact; the street address alone may lead to the wrong side of a large facility.",
    commercialIntro: "Alameda County commercial pickups often need a handoff between the driver, property contact and receiving workshop. Before calling, gather the truck model, approximate loaded weight, trailer status and whether the wheels roll. Tell us if cargo, damaged suspension or a narrow loading area will affect recovery. We can discuss medium-duty and heavy-duty towing, semi-truck transport and equipment moves without assuming that a passenger-car flatbed is enough. Businesses can use commercial accounts with billing on file and one number for drivers; dispatch still assesses each vehicle and pickup individually.",
    responseNote: "In the East Bay, a response can be around 15 minutes when the right truck is close, or under 15 minutes based on proximity. Location and job requirements matter. A Tri-Valley pickup can take longer than a call near Hayward or San Leandro, and freeway congestion or a locked yard can add time. Give dispatch your actual position and vehicle details for a relevant estimate. There is no county-wide guaranteed arrival time.",
    confidencePoints: [
      {
        "title": "Bayfront and inland pickups",
        "body": "We serve both sides of the county. A location pin helps distinguish a nearby city pickup from an inland trip."
      },
      {
        "title": "Yard access before arrival",
        "body": "Gate instructions and an on-site contact are useful for industrial jobs. Do not send a driver to an entrance that cannot admit the truck."
      },
      {
        "title": "Recovery matched to the vehicle",
        "body": "Tell us if a car can roll, a van is loaded or a truck has axle damage. Those details change the loading plan."
      }
    ],
    commonScenarios: [
      "A loaded delivery vehicle disabled at an East Bay warehouse",
      "An AWD car needing flatbed transport from a Berkeley street",
      "An inland commuter breakdown requiring a tow to a chosen repair shop"
    ],
    serviceHighlights: [
      {
        "title": "Commercial and medium-duty towing",
        "body": "Work trucks and delivery vans need a weight and access check. Tell us the loaded condition and whether the property can accommodate recovery equipment.",
        "imageId": "medium_commercial_truck_recovery",
        "featured": true
      },
      {
        "title": "EV and AWD transport",
        "body": "Share the drivetrain, wheel condition and any tow-mode issue. We plan transport around the vehicle rather than assuming it can be pulled with wheels on the road.",
        "imageId": "light_rivian_ev"
      },
      {
        "title": "Heavy-duty towing and equipment moves",
        "body": "For a tractor, trailer or heavy machine, describe the configuration and receiving yard. A disabled loaded truck needs different preparation from a scheduled equipment move.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    localGuide: [
      {
        "title": "County road information is not city road information",
        "body": "Alameda County directs drivers to Public Works for county road conditions and closures. Its road-maintenance service covers unincorporated communities. If the pickup is on a city street, check that city’s information as well; do not treat a county road page as a complete picture of Oakland, Fremont or every other city.",
        "source": {
          "label": "Alameda County road conditions",
          "url": "https://www.acgov.org/property/roads.htm"
        }
      },
      {
        "title": "Freeway help may be available before a private tow",
        "body": "Bay Area Freeway Service Patrol provides free assistance on designated freeway routes during their operating hours, which vary. It can include minor repairs or moving a vehicle to safety. For a non-emergency freeway problem, 511 Freeway Assist can connect you to help; emergencies belong on 911. It is not a promise of a tow to your preferred repair shop.",
        "source": {
          "label": "511 Freeway Service Patrol guidance",
          "url": "https://511.org/511phone/fsp/faq"
        }
      }
    ],
    faqs: [
      {
        "q": "Do you tow between the East Bay and Tri-Valley?",
        "a": "Yes, we serve Alameda County pickups and can discuss a destination elsewhere. Give both addresses when requesting a quote. The distance, vehicle and access requirements determine the plan; the county boundary is not a fixed-price zone."
      },
      {
        "q": "Can a commercial driver request towing from a warehouse?",
        "a": "Yes. Provide the gate entrance, vehicle dimensions, loaded weight and site contact. If access needs permission, arrange it with the property first. We do not assume that an industrial address gives unrestricted entry."
      },
      {
        "q": "Does Freeway Service Patrol replace a tow to my mechanic?",
        "a": "Not necessarily. The public program is route- and schedule-dependent and focuses on assistance and moving disabled vehicles to safety. Tell us where the vehicle is now and where you need it delivered if further transport is required."
      },
      {
        "q": "Who releases a vehicle towed in unincorporated Alameda County?",
        "a": "Confirm the agency that ordered the tow and ask it and the storage operator about the specific release. County geography alone does not establish authority. Heavy Haulers can discuss a separate transport request after collection is authorized."
      }
    ],
    relatedCities: [
      {
        "slug": "oakland",
        "anchorBlurb": "City service and vehicle release guidance"
      },
      {
        "slug": "hayward",
        "anchorBlurb": "Local hub and pickup information"
      },
      {
        "slug": "san-leandro",
        "anchorBlurb": "Industrial and passenger vehicle service"
      },
      {
        "slug": "fremont",
        "anchorBlurb": "South East Bay towing information"
      },
      {
        "slug": "berkeley",
        "anchorBlurb": "City streets and local guidance"
      },
      {
        "slug": "pleasanton",
        "anchorBlurb": "Tri-Valley service details"
      },
      {
        "slug": "livermore",
        "anchorBlurb": "Inland pickup and transport guidance"
      }
    ],
    images: { hero: ("light_hillside_recovery"), services: [("medium_commercial_truck_recovery"), ("light_rivian_ev"), ("heavy_semi_box_trailer")], finalCta: ("light_suv_highway") },
    testimonials: [
      { name: "Victor H.", neighborhood: "Oakland", vehicle: "Isuzu NPR", quote: "County dispatch knew port gate etiquette — saved us hours." },
      { name: "Lena M.", neighborhood: "Pleasanton", vehicle: "Tesla Model 3", quote: "680 was brutal — ETAs were honest and still beat my fear." },
      { name: "Gary P.", neighborhood: "Fremont", vehicle: "Freightliner M2", quote: "Right wrecker class. No second truck needed." },
    ],
    signatureColor: "blue",
  },
  {
    slug: "santa-clara-county",
    kind: "county-hub",
    url: "/locations/santa-clara-county",
    county: "Santa Clara County",
    countySlug: "santa-clara-county",
    state: "CA",
    phone: countyHubInfo["santa-clara-county"].phone,
    nearestHub: countyHubInfo["santa-clara-county"].hub,
    geo: GEO["santa-clara-county"]!,
    primaryKeyword: "santa clara county towing",
    city: "Santa Clara County",
    heroKicker: "South Bay vehicle towing, day and night",
    metaTitle: "Santa Clara County Towing & Recovery | Heavy Haulers",
    metaDescription: "Santa Clara County towing, EV flatbeds and commercial recovery. South Bay pickup planning, county road resources and links to local city service pages.",
    h1: "Santa Clara County Towing & Recovery",
    heroSubhead: "Our San Jose hub supports South Bay car towing, electric vehicle transport and commercial recovery, with equipment selected for the job.",
    neighborhoodIntro: "We serve Santa Clara County communities from Palo Alto and Mountain View through the central South Bay. The city links below explain local pickup considerations without turning this page into a list of landmarks. Give us a precise location for an expressway, office campus or residential garage. Palo Alto belongs in this county geographically, even though its approved dispatch phone follows our Peninsula routing.",
    localIntro: "South Bay towing calls often start with an access question: can a recovery truck enter the garage, reach the office parking area or approach the disabled vehicle safely? Heavy Haulers offers passenger car towing, EV flatbed service, medium-duty and heavy-duty towing, recovery and heavy equipment transport. A county-level request is enough to start, but we need the pickup pin and vehicle details to plan it. If the car has no power, locked wheels or a low body, say so at the first call. For a business property, identify the usable entrance instead of only naming the campus.",
    commercialIntro: "A South Bay commercial vehicle can be a contractor van, a loaded box truck or a tractor and trailer. Give dispatch the actual configuration, approximate weight and failure, not only the company name or fleet number. For equipment transport, include machine dimensions, loading arrangements and the delivery site’s access window. Our commercial service covers medium and heavy vehicles as well as lighter business cars. Accounts with billing on file are available so drivers can call one number; the towing plan still depends on the vehicle, access and destination rather than an unconfirmed priority commitment.",
    responseNote: "A suitable truck already nearby can often respond in around 15 minutes, sometimes under 15 depending on proximity. The exact South Bay pickup, vehicle and equipment requirement affect the estimate. A blocked garage entrance, an event-related detour or a commercial recovery can need more time than an accessible roadside car. Tell dispatch what is preventing movement and where the truck can reach you. The timing is an estimate, not a guarantee for every Santa Clara County call.",
    confidencePoints: [
      {
        "title": "Garage details matter",
        "body": "Vehicle height is only part of the picture. Share the entry limit, ramps and whether the vehicle can reach an open loading area."
      },
      {
        "title": "Tow-mode and wheel condition",
        "body": "An electric car without power may need a different loading approach. Give the model and explain what still works."
      },
      {
        "title": "Business pickup preparation",
        "body": "A yard contact and the truck’s loaded dimensions help prepare commercial recovery or an equipment move."
      }
    ],
    commonScenarios: [
      "An electric car that cannot power on inside an office garage",
      "A commercial truck awaiting recovery from a South Bay business yard",
      "A passenger vehicle needing transport after a repair shop diagnosis"
    ],
    serviceHighlights: [
      {
        "title": "EV flatbeds and passenger vehicle towing",
        "body": "For a South Bay EV, tell us the model and whether tow mode is available. Low-clearance and locked-wheel pickups need advance loading discussion.",
        "imageId": "light_rivian_ev",
        "featured": true
      },
      {
        "title": "Utility and medium-duty vehicles",
        "body": "Service trucks and contractor vans may carry equipment that changes their weight. Describe the load and property access before dispatch chooses a truck.",
        "imageId": "medium_att_service_truck"
      },
      {
        "title": "Heavy recovery and equipment transport",
        "body": "We handle heavy vehicles and machinery as part of our commercial offering. Provide dimensions, axle or wheel damage and the intended unloading point.",
        "imageId": "heavy_semi_box_trailer"
      }
    ],
    localGuide: [
      {
        "title": "Use the county’s expressway traffic cameras",
        "body": "Santa Clara County’s live traffic resource lets drivers select county expressways and camera locations. It can help you describe conditions around an expressway pickup. A camera view is not a guarantee that a shoulder or loading area is safe, and it is not complete coverage of all city roads or state highways.",
        "source": {
          "label": "Santa Clara County live traffic",
          "url": "https://saecommon.sccgov.org/drupalhtml/rda_map/SCCGOV_Live_Traffic.html"
        }
      },
      {
        "title": "Check the road-closure resource for county roads",
        "body": "The county publishes a Roads and Airports road-closure dataset. Use the current resource when planning a pickup affected by county road work, alongside the relevant city or state road information. Share a closure that changes access with dispatch rather than assuming the usual approach is open.",
        "source": {
          "label": "Santa Clara County road-closure data",
          "url": "https://data.sccgov.org/Transportation/RDA_RoadClosures/jjzv-5326"
        }
      },
      {
        "title": "A county location does not identify the release agency",
        "body": "The Santa Clara County Sheriff serves unincorporated areas and some contract cities. That does not mean every vehicle towed within the county is released through the Sheriff. For an impound, identify who ordered the tow and contact that agency and the storage operator before booking transport.",
        "source": {
          "label": "Santa Clara County Sheriff",
          "url": "https://countysheriff.sccgov.org/home"
        }
      }
    ],
    faqs: [
      {
        "q": "Why is Palo Alto listed with Santa Clara County?",
        "a": "Palo Alto is geographically in Santa Clara County. Its existing Peninsula dispatch routing stays in place, so the city page retains its approved phone. Directory grouping is about location, not a change in who answers your call."
      },
      {
        "q": "What if my EV is underground and cannot enter tow mode?",
        "a": "Give us the garage height, ramp details, vehicle model and wheel condition. Do not try to force the car to move. Dispatch can discuss a suitable recovery approach and whether access permits the required equipment."
      },
      {
        "q": "Can you tow a loaded South Bay service truck?",
        "a": "We offer medium-duty and heavy-duty towing. Provide approximate loaded weight, overall dimensions and whether a trailer is attached. Cargo and vehicle condition affect what is needed; a vehicle category alone is not enough to select equipment."
      },
      {
        "q": "Does an event venue guarantee tow-truck access?",
        "a": "No. Tell dispatch the specific property entrance, restrictions and any instructions from site staff. A nearby event can change traffic or access, but we do not claim special access privileges or a fixed event-day arrival time."
      }
    ],
    relatedCities: [
      {
        "slug": "san-jose",
        "anchorBlurb": "San Jose hub and local towing guidance"
      },
      {
        "slug": "sunnyvale",
        "anchorBlurb": "City pickup and vehicle release information"
      },
      {
        "slug": "mountain-view",
        "anchorBlurb": "Local roads and towing service"
      },
      {
        "slug": "palo-alto",
        "anchorBlurb": "Palo Alto towing and garage guidance"
      },
      {
        "slug": "milpitas",
        "anchorBlurb": "Commercial and passenger vehicle recovery"
      },
      {
        "slug": "cupertino",
        "anchorBlurb": "City towing and access information"
      },
      {
        "slug": "santa-clara",
        "anchorBlurb": "Local service and property pickup guidance"
      }
    ],
    images: { hero: ("light_rivian_ev"), services: [("light_luxury_flatbed"), ("light_suv_highway"), ("medium_att_service_truck")], finalCta: ("light_ram_truck") },
    testimonials: [
      { name: "Jason K.", neighborhood: "San Jose", vehicle: "Lucid Air", quote: "County dispatch routed SJC-savvy crew — flawless flatbed." },
      { name: "Emily R.", neighborhood: "Milpitas", vehicle: "Ford Transit", quote: "880/680 merge nightmare — they still found me." },
      { name: "Nina O.", neighborhood: "Mountain View", vehicle: "Tesla Model S", quote: "Shoreline concert traffic — honest ETAs saved my sanity." },
    ],
    signatureColor: "warning",
  },
  {
    slug: "contra-costa-county",
    kind: "county-hub",
    url: "/locations/contra-costa-county",
    county: "Contra Costa County",
    countySlug: "contra-costa-county",
    state: "CA",
    phone: countyHubInfo["contra-costa-county"].phone,
    nearestHub: countyHubInfo["contra-costa-county"].hub,
    geo: GEO["contra-costa-county"]!,
    primaryKeyword: "contra costa county towing",
    city: "Contra Costa County",
    heroKicker: "Concord dispatch for county-wide towing",
    metaTitle: "Contra Costa County Towing & Recovery | Heavy Haulers",
    metaDescription: "Contra Costa County car towing, commercial recovery and EV transport. Concord dispatch, East County pickup advice, road resources and local city guides.",
    h1: "Contra Costa County Towing & Recovery",
    heroSubhead: "Heavy Haulers serves central, western and eastern Contra Costa County with passenger vehicle towing and medium- and heavy-duty recovery.",
    neighborhoodIntro: "Contra Costa County coverage stretches from Richmond through central county communities to Antioch and East County. A Concord dispatch hub does not mean every pickup is close to Concord. Share the exact position and destination so we can discuss the trip that applies to you. Stockton is served separately in San Joaquin County, while Pleasanton and Oakland are neighboring Alameda County destinations rather than Contra Costa cities.",
    localIntro: "A disabled car on the west side of Contra Costa County may need a different approach from a loaded truck east of Concord. Heavy Haulers provides car towing, EV flatbeds, commercial towing, heavy-duty recovery and equipment transport across the county. Tell dispatch the road, direction and nearest safe access point, or the correct gate for a private property. We use the vehicle’s condition and destination to plan service. This county page helps with cross-city pickups; the city guides below provide more focused local information when you know which community you are in.",
    commercialIntro: "For a Contra Costa industrial or commercial pickup, access can be as important as vehicle weight. Ask the site contact about visitor instructions and the loading area, then give dispatch the truck dimensions, approximate loaded weight and whether any wheels or axles are damaged. We offer towing and recovery for medium and heavy vehicles and transport for heavy equipment. Do not assume a controlled industrial property admits a tow truck without permission. Commercial accounts with billing on file and one number for drivers are available, but each pickup is planned on its own requirements.",
    responseNote: "Around 15 minutes can be a reasonable estimate when a suitable truck is already close to your Contra Costa pickup, and sometimes it can be under 15 based on proximity. It is not a county-wide guarantee. Distance from the available truck, road conditions, equipment needs and site entry all matter. A Richmond or East County job may need more travel than one near Concord. Call with the exact pickup and vehicle condition so dispatch can discuss a realistic estimate.",
    confidencePoints: [
      {
        "title": "Concord hub, wider service area",
        "body": "We serve more than the area around the hub. The truck’s position and your pickup determine the travel involved."
      },
      {
        "title": "Industrial access checked early",
        "body": "Provide a gate contact, entry instructions and loading space. A business address alone does not authorize access."
      },
      {
        "title": "Car and commercial recovery",
        "body": "A commuter EV and a loaded truck need different equipment. Describe the failure and wheel condition, not only the destination."
      }
    ],
    commonScenarios: [
      "A disabled commuter car needing transport from central county",
      "A commercial vehicle inside a controlled-access industrial property",
      "An East County pickup with a destination across the county boundary"
    ],
    serviceHighlights: [
      {
        "title": "Car towing and roadside recovery",
        "body": "Share your direction of travel and current safe position. If the vehicle has already been moved from the freeway, give the new pickup point.",
        "imageId": "light_suv_highway",
        "featured": true
      },
      {
        "title": "Commercial and heavy-duty towing",
        "body": "Truck configuration, load and wheel damage define the recovery. Tell us about restricted yard access and the receiving workshop before arranging service.",
        "imageId": "heavy_semi_box_trailer"
      },
      {
        "title": "Electric vehicle flatbeds",
        "body": "We plan an EV pickup around the model, tow-mode availability and loading space. A locked-wheel vehicle should be described before equipment is dispatched.",
        "imageId": "light_rivian_ev"
      }
    ],
    localGuide: [
      {
        "title": "Check current county road and lane closures",
        "body": "Contra Costa County publishes a road and lane closures resource for county roads. Use it to check whether work affects a pickup or delivery approach. It should not be treated as a live list for every incorporated city street or state freeway; check the responsible road authority when needed.",
        "source": {
          "label": "Contra Costa County road and lane closures",
          "url": "https://www.contracosta.ca.gov/9911/Road-and-Lane-Closures"
        }
      },
      {
        "title": "Freeway patrol coverage depends on the route and time",
        "body": "The Bay Area Freeway Service Patrol can provide free help on designated routes during operating hours. Assistance may include a minor repair or moving a disabled vehicle to safety. Check the current map for the route rather than assuming the entire county has continuous coverage. A private tow to a chosen destination is a separate request.",
        "source": {
          "label": "511 Freeway Service Patrol map",
          "url": "https://511.org/511phone/fsp/map"
        }
      }
    ],
    faqs: [
      {
        "q": "Can I arrange a tow from East County to another county?",
        "a": "Yes, tell us both the pickup and destination when asking for a quote. Vehicle condition, distance and loading access determine the plan. County boundaries do not imply a transfer between tow trucks or a standard flat price."
      },
      {
        "q": "Does calling Concord dispatch mean a truck arrives from Concord?",
        "a": "The hub coordinates our Contra Costa service. The actual estimate depends on available equipment and the truck’s position, not just the hub address. Give dispatch the precise location rather than assuming a fixed travel time."
      },
      {
        "q": "Can you enter a restricted industrial site to recover a truck?",
        "a": "We can discuss the job, but site permission and entry instructions must be arranged. Provide a property contact and vehicle details. We do not claim special authorization to enter a refinery, yard or other controlled property."
      },
      {
        "q": "Is a county tow request the same as an impound release?",
        "a": "No. Contact the agency that ordered the tow and the storage operator for release requirements. Once collection is authorized, you can request onward transport if the vehicle cannot be driven. Do not assume one county office controls every tow."
      }
    ],
    relatedCities: [
      {
        "slug": "concord",
        "anchorBlurb": "Concord hub and city pickup information"
      },
      {
        "slug": "walnut-creek",
        "anchorBlurb": "City towing and vehicle release guidance"
      },
      {
        "slug": "richmond",
        "anchorBlurb": "Western county pickup details"
      },
      {
        "slug": "antioch",
        "anchorBlurb": "East County towing and local information"
      }
    ],
    images: { hero: ("heavy_oversize_sunset"), services: [("heavy_semi_box_trailer"), ("light_suv_highway"), ("medium_commercial_truck_recovery")], finalCta: ("heavy_oversize_peterbilt_cat") },
    testimonials: [
      { name: "Andre C.", neighborhood: "Concord", vehicle: "Chevy Silverado", quote: "680 chaos — dispatcher owned the updates. Crew was dialed." },
      { name: "Patricia W.", neighborhood: "Walnut Creek", vehicle: "BMW X3", quote: "Broadway Plaza Saturday — patient, professional, fast." },
      { name: "Hassan E.", neighborhood: "Richmond", vehicle: "Freightliner M2", quote: "Industrial gate + wind — still no drama. Pros." },
    ],
    signatureColor: "orange",
  },
];
