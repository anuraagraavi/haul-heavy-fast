import { CheckCircle, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import ProcessSteps from "@/components/landing/ProcessSteps";
import FinalCTA from "@/components/landing/FinalCTA";
import StickyMobileCTA from "@/components/landing/StickyMobileCTA";
import LocationTrustStrip from "@/components/locations/LocationTrustStrip";
import LocationsCarousel from "@/components/locations/LocationsCarousel";
import LocalKnowledgePanel from "@/components/locations/LocalKnowledgePanel";
import LocationTestimonials from "@/components/locations/LocationTestimonials";
import OurServiceStandard from "@/components/locations/OurServiceStandard";
import { landingImagesById } from "@/data/landingImages";
import type { LocationData } from "@/data/locations";
import { cn } from "@/lib/utils";
import { COMMERCIAL_SERVICES } from "@/data/commercialServices";

export type CityTemplateBelowFoldProps = {
  data: LocationData;
  phoneHref: string;
  locCampaign: string;
  confidenceHeadingClass: string;
};

/** Below-the-fold location content (code-split from CityTemplate). */
export default function CityTemplateBelowFold({
  data,
  phoneHref,
  locCampaign,
  confidenceHeadingClass,
}: CityTemplateBelowFoldProps) {
  return (
    <>
      <LocationTrustStrip />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-center">
            Towing in {data.city} with Heavy Haulers
          </h2>
          <p className="text-muted-foreground leading-relaxed text-center md:text-lg">{data.localIntro}</p>
        </div>
      </section>

      {data.localGuide && data.localGuide.length > 0 && (
        <section className="py-16 border-t border-border">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Good to know before you need a tow in {data.city}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.localGuide.map((item) => (
                <article key={item.title} className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
                  {item.source && (
                    <a
                      href={item.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline"
                    >
                      Source: {item.source.label}
                      <ExternalLink className="w-3 h-3" aria-hidden />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <h2
            className={cn(
              "text-3xl font-bold text-foreground mb-8 text-center inline-block mx-auto w-full rounded-2xl py-3 px-4",
              confidenceHeadingClass,
            )}
          >
            Why {data.city} drivers choose Heavy Haulers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.confidencePoints.map((point) => (
              <article key={point.title} className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{point.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Service & vehicle coverage in {data.city}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {data.serviceHighlights.map((h) => {
              const image = landingImagesById[h.imageId];
              return (
                <article
                  key={h.title}
                  className={cn(
                    "bg-card border border-border rounded-2xl overflow-hidden flex flex-col",
                    h.featured && "md:col-span-2 lg:col-span-2",
                  )}
                >
                  <div className={cn("relative", h.featured && "md:flex md:items-stretch flex-1")}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className={cn("w-full object-cover", h.featured ? "md:w-1/2 h-56 md:h-auto md:min-h-[220px]" : "h-44")}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className={cn("p-5 md:p-6 flex flex-col flex-1", h.featured && "md:w-1/2")}>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{h.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">{h.body}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3 text-center">For fleets and truck drivers</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-center">
            Commercial and heavy duty towing in {data.city}
          </h2>
          <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto mb-8">
            {data.commercialIntro ?? (
              <>
                Trucks that break down in {data.city} usually do it on the roads freight actually uses
                {data.freeways && data.freeways.length > 0 ? `, like ${data.freeways.slice(0, 2).join(" and ")}` : ""}. We send heavy wreckers and
                rotators for semi trucks, box trucks, buses and motorhomes, and we can recover vehicles that left the pavement.
                Call {data.phone} and dispatch will route the closest heavy unit to you.
              </>
            )}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {COMMERCIAL_SERVICES.map((c) => (
              <Link key={c.slug} to={c.path} className="rounded-xl border border-border bg-card p-4 hover:border-primary transition-colors">
                <span className="block font-semibold text-foreground">{c.navLabel}</span>
                <span className="block text-xs text-muted-foreground mt-1">{c.navBlurb}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {data.localKnowledge && data.localKnowledge.length > 0 && (
        <LocalKnowledgePanel city={data.city} items={data.localKnowledge} />
      )}

      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Where we tow in {data.city}</h2>
          <p className="text-muted-foreground mb-8 text-center leading-relaxed md:text-lg">{data.neighborhoodIntro}</p>
          <h3 className="text-lg font-semibold text-foreground mb-3 text-center">Calls we get most in {data.city}</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-3xl mx-auto">
            {data.commonScenarios.map((scenario) => (
              <li key={scenario} className="text-sm text-muted-foreground flex items-start gap-2">
                <CheckCircle className="w-3 h-3 text-success shrink-0 mt-1" aria-hidden /> {scenario}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps
        phoneDisplay={data.phone}
        phoneHref={phoneHref}
        phoneGtagCampaign={locCampaign}
        phoneGtagSource="location_process_steps_phone"
      />

      {data.responseNote ? (
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">How soon we can reach you in {data.city}</h2>
            <p className="text-muted-foreground leading-relaxed md:text-lg">{data.responseNote}</p>
          </div>
        </section>
      ) : (
        <OurServiceStandard locationLabel={data.city} />
      )}

      {data.relatedGuides && data.relatedGuides.length > 0 && (
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold text-foreground mb-4 text-center flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" aria-hidden />
              Local towing guides for {data.city}
            </h2>
            <ul className="space-y-2">
              {data.relatedGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    to={`/blog/${guide.slug}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">{data.city} towing questions</h2>
          <div className="space-y-4">
            {data.faqs.map((faq) => (
              <details key={faq.q} className="bg-card border border-border rounded-xl p-5">
                <summary className="font-semibold text-foreground cursor-pointer">{faq.q}</summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LocationTestimonials city={data.city} testimonials={data.testimonials} />

      <LocationsCarousel currentSlug={data.slug} />
      <FinalCTA
        phoneDisplay={data.phone}
        phoneHref={phoneHref}
        phoneGtagCampaign={locCampaign}
        phoneGtagSource="location_final_cta"
      />
      <StickyMobileCTA phoneDisplay={data.phone} phoneHref={phoneHref} gtagCampaign={locCampaign} />
    </>
  );
}
