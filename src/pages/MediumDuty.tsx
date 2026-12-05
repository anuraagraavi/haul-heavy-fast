import { Helmet } from "react-helmet-async";
import SEOBreadcrumbs from "@/components/SEOBreadcrumbs";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Truck, Building2, Caravan, CheckCircle, Clock, Shield, Wrench } from "lucide-react";
import mediumDutyServiceImage from "@/assets/gallery/specialty-equipment-lowboy-1600.webp";
import mediumDutyCommercial from "@/assets/gallery/sfpd-patrol-car-tow-1600.webp";
import mediumDutyRv from "@/assets/medium-duty-rv.jpeg";
import mediumDutyRecovery from "@/assets/medium-duty-recovery.jpeg";
import { PRIMARY_DISPATCH_E164, PRIMARY_DISPATCH_PHONE_DISPLAY, PRIMARY_DISPATCH_TEL_HREF } from "@/data/screenshotDispatchHubs";

const MediumDuty = () => {
  const vehicleTypes = [
    {
      category: "Commercial Vehicles",
      image: mediumDutyCommercial,
      alt: "H&H wrecker towing a San Francisco police patrol car",
      vehicles: ["Box trucks (up to 26,000 lbs)", "Delivery vans", "Work trucks", "Cargo vans", "Food trucks"]
    },
    {
      category: "Recreational Vehicles",
      image: mediumDutyRv,
      alt: "Travel trailer loaded on an H&H Towing flatbed at night",
      vehicles: ["Small RVs & motorhomes", "Travel trailers", "Camper vans", "Toy haulers"]
    },
    {
      category: "Specialty Vehicles",
      image: mediumDutyRecovery,
      alt: "H&H wrecker towing a damaged box truck on a highway shoulder",
      vehicles: ["Emergency vehicles", "Municipal trucks", "Utility vehicles", "Medium construction equipment"]
    }
  ];

  const scenarios = [
    {
      icon: Wrench,
      title: "Mechanical Breakdowns",
      description: "Engine failure, transmission problems, or other mechanical issues that leave your medium-duty vehicle stranded."
    },
    {
      icon: Building2,
      title: "Commercial Relocations", 
      description: "Business vehicle relocations, fleet repositioning, or moving vehicles between job sites."
    },
    {
      icon: Shield,
      title: "Accident Recovery",
      description: "Professional recovery services for medium-duty vehicles involved in accidents or off-road situations."
    }
  ];

  const benefits = [
    "Specialized medium-duty equipment",
    "Experienced commercial operators", 
    "Fast response for business vehicles",
    "Flexible scheduling for fleet needs",
    "Comprehensive insurance coverage",
    "24/7 emergency availability"
  ];

  const faqs = [
    {
      question: "What's the weight limit for medium-duty towing?",
      answer: "We handle vehicles from 10,000 to 26,000 lbs GVWR, including box trucks, delivery vehicles, small RVs, and commercial equipment."
    },
    {
      question: "Do you offer fleet service contracts?", 
      answer: "Yes, we provide commercial contracts for businesses with multiple medium-duty vehicles, including priority dispatch and volume pricing."
    },
    {
      question: "Can you tow vehicles with commercial cargo?",
      answer: "We can tow loaded commercial vehicles, though we'll need details about cargo type and weight for proper equipment selection."
    },
    {
      question: "How quickly can you respond to commercial breakdowns?",
      answer: "Priority response for commercial vehicles typically within 20-45 minutes, understanding that business downtime costs money."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Commercial Truck Towing San Francisco - Medium Duty Vehicle Recovery | Bay Area</title>
        <meta name="description" content="Professional medium-duty towing San Francisco. Box trucks, delivery vehicles, RVs, commercial fleet towing. Priority response for business vehicles in Bay Area." />
        <meta name="keywords" content="commercial truck towing San Francisco, medium duty towing Bay Area, box truck towing, delivery vehicle recovery, RV towing San Francisco, business vehicle towing" />
        <link rel="canonical" href="https://heavytowpro.com/services/medium-duty" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Commercial Truck Towing San Francisco - Medium Duty Vehicle Recovery" />
        <meta property="og:description" content="Professional medium-duty towing in San Francisco Bay Area. Box trucks, delivery vehicles, RVs, and commercial fleet services." />
        <meta property="og:url" content="https://heavytowpro.com/services/medium-duty" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Commercial Truck Towing San Francisco - Medium Duty Services" />
        <meta name="twitter:description" content="Professional medium-duty towing for commercial vehicles, RVs, and delivery trucks in San Francisco Bay Area." />
        
        {/* Local business geo-targeting */}
        <meta name="geo.region" content="US-CA" />
        <meta name="geo.placename" content="San Francisco, CA" />
        <meta name="geo.position" content="37.7749;-122.4194" />
        
        {/* Schema.org JSON-LD for Medium Duty Service */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Medium Duty Commercial Vehicle Towing",
            "description": "Professional medium-duty towing for commercial vehicles, box trucks, and RVs in San Francisco Bay Area",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Heavy Haulers San Francisco", 
              "telephone": PRIMARY_DISPATCH_E164,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "San Francisco",
                "addressRegion": "CA",
                "addressCountry": "US"
              }
            },
            "serviceType": ["Medium Duty Towing", "Commercial Vehicle Recovery", "Box Truck Towing", "RV Towing"],
            "areaServed": [
              "San Francisco County, CA",
              "San Mateo County, CA",
              "Alameda County, CA", 
              "Santa Clara County, CA"
            ],
            "availableChannel": {
              "@type": "ServiceChannel",
              "servicePhone": PRIMARY_DISPATCH_E164,
              "availableLanguage": "English"
            },
            "hoursAvailable": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "00:00",
              "closes": "23:59"
            }
          })}
        </script>
      </Helmet>
      <SEOBreadcrumbs />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Medium-Duty Towing
                <span className="bg-gradient-primary bg-clip-text text-transparent ml-2">
                  Solutions
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Professional towing for commercial vehicles, delivery trucks, RVs, and work vehicles. 
                When your business vehicle breaks down, we understand that time is money and respond accordingly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button variant="hero" size="lg" asChild>
                  <a href={PRIMARY_DISPATCH_TEL_HREF}>
                    <Phone className="w-5 h-5 mr-2" />
                    Call {PRIMARY_DISPATCH_PHONE_DISPLAY}
                  </a>
                </Button>
                <Button variant="secondary" size="lg" asChild>
                  <a href="/get-a-quote">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Get Free Quote
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicle Types */}
        <section className="py-20" id="vehicles">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Medium-Duty Vehicle Types We Handle
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From commercial delivery trucks to recreational vehicles, our medium-duty fleet 
                is equipped to handle vehicles between 10,000 and 26,000 lbs GVWR.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {vehicleTypes.map((type, index) => (
                <div key={index} className="bg-card border border-border rounded-xl overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.alt}
                    className="w-full h-48 object-cover"
                    width={400}
                    height={225}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">{type.category}</h3>
                  <ul className="space-y-2">
                    {type.vehicles.map((vehicle, vehicleIndex) => (
                      <li key={vehicleIndex} className="flex items-center text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        {vehicle}
                      </li>
                    ))}
                  </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Common Scenarios */}
        <section className="py-20 bg-muted/20" id="cases">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Common Medium-Duty Scenarios
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Whether it's an unexpected breakdown or planned relocation, we're equipped 
                to handle the unique challenges of medium-duty vehicle transport.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {scenarios.map((scenario, index) => {
                const IconComponent = scenario.icon;
                return (
                  <div key={index} className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-elevated transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">{scenario.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{scenario.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  How Medium-Duty Towing Works
                </h2>
                <p className="text-xl text-muted-foreground">
                  Our process is designed for efficiency, especially when dealing with commercial vehicles where downtime affects your business.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">1</div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Assessment Call</h3>
                        <p className="text-muted-foreground">We gather vehicle details, location, and specific requirements for your medium-duty vehicle.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">2</div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Equipment Dispatch</h3>
                        <p className="text-muted-foreground">We dispatch the appropriate medium-duty tow truck with the right capacity and equipment.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">3</div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Professional Loading</h3>
                        <p className="text-muted-foreground">Experienced operators use proper techniques to safely load and secure your vehicle.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">4</div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Secure Transport</h3>
                        <p className="text-muted-foreground">Safe transport to your destination with real-time updates on delivery status.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  <img
                    src={mediumDutyServiceImage}
                    alt="Peterbilt tractor hauling specialty equipment on a lowboy trailer"
                    className="w-full h-80 object-cover"
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Medium-Duty Towing Benefits
                </h2>
                <p className="text-xl text-muted-foreground">
                  Why businesses and RV owners choose Heavy Haulers for their medium-duty needs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-card border border-border rounded-lg p-4">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Medium-Duty Towing Questions
                </h2>
              </div>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Need Medium-Duty Towing Now?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Commercial breakdowns can't wait. Our priority dispatch understands that your business vehicle downtime costs money.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button variant="hero" size="xl" asChild>
                  <a href={PRIMARY_DISPATCH_TEL_HREF}>
                    <Phone className="w-5 h-5 mr-2" />
                    Call {PRIMARY_DISPATCH_PHONE_DISPLAY}
                  </a>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <a href="/get-a-quote">Fleet Quote</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MediumDuty;