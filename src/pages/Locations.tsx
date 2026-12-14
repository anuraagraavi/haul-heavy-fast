import { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";
import { CITY_LOCATIONS, COUNTY_HUB_LOCATIONS, CITIES_BY_GEOGRAPHIC_COUNTY } from "@/data/locations";
import { DISPATCH_HUBS } from "@/data/coverage";
import { PRIMARY_DISPATCH_PHONE_DISPLAY, PRIMARY_DISPATCH_TEL_HREF } from "@/data/screenshotDispatchHubs";
import { telHrefFromNational } from "@/lib/phone";

const BASE_URL = "https://heavytowpro.com";

const LEGACY_HASH_REDIRECTS: Record<string, string> = {
  "#san-francisco": "/towing-san-francisco",
  "#san-mateo": "/locations/san-mateo-county",
  "#alameda": "/locations/alameda-county",
  "#santa-clara": "/locations/santa-clara-county",
  "#contra-costa": "/locations/contra-costa-county",
  "#central-valley": "/towing-stockton",
};

const Locations = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const hash = location.hash.toLowerCase();
    if (!hash) return;
    const slugHash = hash.replace("#", "");
    const cityMatch = CITY_LOCATIONS.find((city) => city.slug === slugHash);
    const redirectPath = cityMatch?.url ?? LEGACY_HASH_REDIRECTS[hash];
    if (redirectPath) navigate(redirectPath, { replace: true });
  }, [location.hash, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Towing Locations by County & City | Heavy Haulers Bay Area</title>
        <meta
          name="description"
          content="Find Heavy Haulers towing coverage by county and city across the Bay Area and Stockton, plus dispatch hub addresses and local phone numbers."
        />
        <meta property="og:title" content="Towing Locations by County & City | Heavy Haulers Bay Area" />
        <meta property="og:description" content="Find Heavy Haulers towing coverage by county and city across the Bay Area and Stockton, plus dispatch hub addresses and local phone numbers." />
        <meta property="og:url" content="https://heavytowpro.com/locations" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Towing Locations by County & City | Heavy Haulers Bay Area" />
        <meta name="twitter:description" content="Find Heavy Haulers towing coverage by county and city across the Bay Area and Stockton, plus dispatch hub addresses and local phone numbers." />
        <link rel="canonical" href="https://heavytowpro.com/locations" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "item": { "@id": `${BASE_URL}/`, "name": "Home" },
              },
              {
                "@type": "ListItem",
                "position": 2,
                "item": { "@id": `${BASE_URL}/locations`, "name": "Locations" },
              },
            ],
          })}
        </script>
      </Helmet>
      <main className="pt-20">
        <section className="py-14 bg-gradient-subtle">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Towing Coverage by County and City</h1>
            <p className="text-lg text-muted-foreground mb-8">
              We serve 26 cities across the Bay Area and Stockton. Choose a county overview for wider pickup planning or a city guide for local towing details. Our eight dispatch hubs are listed below; a service city does not necessarily have its own yard.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href={PRIMARY_DISPATCH_TEL_HREF}>
                <Phone className="w-5 h-5 mr-2" />
                24/7 Dispatch: {PRIMARY_DISPATCH_PHONE_DISPLAY}
              </a>
            </Button>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">County Towing Overviews</h2>
            <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-8">These four guides cover cross-city towing, commercial vehicles and county road resources. San Francisco and Stockton have city pages below, without separate county overview pages.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COUNTY_HUB_LOCATIONS.map((county) => (
                <Link key={county.slug} to={county.url} className="block bg-card border border-border rounded-xl p-6 hover:shadow-elevated">
                  <h3 className="text-xl font-semibold text-foreground">{county.city}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{county.heroSubhead}</p>
                  <p className="text-sm text-primary font-medium mt-3">{county.phone}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">All Cities We Serve</h2>
            <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-8">Cities are grouped by geography, not dispatch boundaries. Palo Alto is in Santa Clara County and keeps its Peninsula dispatch number. San Francisco and Stockton are listed separately so every service city is easy to find.</p>
            <div className="space-y-10">
              {[...COUNTY_HUB_LOCATIONS.map((county) => ({slug: county.slug, city: county.city})), {slug: "san-francisco", city: "San Francisco"}, {slug: "san-joaquin-county", city: "San Joaquin County"}].map((county) => (
                <div key={county.slug}>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{county.city}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {(CITIES_BY_GEOGRAPHIC_COUNTY[county.slug] ?? []).map((city) => (
                      <Link key={city.slug} to={city.url} className="bg-card border border-border rounded-lg px-4 py-3 text-sm hover:border-primary transition-colors">
                        {city.city}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 border-t border-border">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Not sure which location page to choose?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">On a freeway, give your direction of travel and nearest exit or a map pin. On private property, describe the usable entrance and any height limit. If you are between cities, call dispatch with your position rather than guessing a county boundary.</p>
            <p className="text-muted-foreground leading-relaxed mb-4">We offer car towing, EV flatbeds, medium- and heavy-duty towing, recovery and heavy equipment transport. A loaded work truck, locked-wheel EV and accessible roadside car need different preparation. Tell us the vehicle condition and where you want it delivered.</p>
            <p className="text-muted-foreground leading-relaxed mb-4">If police ordered a tow, first contact the ordering agency and storage operator about release. Requesting a new tow does not authorize collection from an impound. For immediate danger or an active-lane emergency, call 911.</p>
            <div className="flex flex-wrap gap-4 text-primary"><Link to="/services">Compare towing services</Link><Link to="/get-a-quote">Request a towing quote</Link></div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Official Dispatch Hubs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {DISPATCH_HUBS.map((hub) => (
                <article key={hub.city} className="bg-card border border-border rounded-xl p-4 flex flex-col gap-2">
                  <h3 className="font-semibold text-foreground">{hub.city}</h3>
                  <p className="text-xs text-muted-foreground flex items-start gap-1">
                    <MapPin className="w-3 h-3 mt-0.5 shrink-0" /> {hub.address}
                  </p>
                  <a className="text-sm text-primary" href={telHrefFromNational(hub.phone)}>
                    {hub.phone}
                  </a>
                  {"url" in hub && hub.url ? (
                    <Button variant="secondary" size="sm" className="mt-auto w-full" asChild>
                      <Link to={hub.url}>Visit {hub.city} Hub Page</Link>
                    </Button>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Locations;
