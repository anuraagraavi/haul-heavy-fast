import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { submitQuoteForm } from "@/lib/formSubmission";
import { useToast } from "@/hooks/use-toast";
import { PRIMARY_DISPATCH_PHONE_DISPLAY } from "@/data/screenshotDispatchHubs";
import { cn } from "@/lib/utils";

type QuickQuoteCampaign = "C1" | "C2" | `LOC-${string}`;

interface QuickQuoteFormProps {
  campaign: QuickQuoteCampaign;
  variant?: "hero" | "section";
  redirectTo?: string;
  defaultLocation?: string;
  /** Use full column width (e.g. location page two-column grid). */
  wideLayout?: boolean;
  /** Merged onto the outer section (e.g. flex-1 for equal-height columns). */
  className?: string;
}

const initialState = {
  name: "",
  phone: "",
  email: "",
  location: "",
};

const waitForAdsConversion = (metadata: Record<string, string>) =>
  new Promise<void>((resolve) => {
    if (typeof window === "undefined" || !window.gtag) {
      resolve();
      return;
    }

    let completed = false;
    const done = () => {
      if (!completed) {
        completed = true;
        resolve();
      }
    };

    const timeout = window.setTimeout(done, 1500);
    window.gtag("event", "conversion", {
      send_to: "AW-17927335103/moPiCPOh-_kbEL_ZteRC",
      value: 1.0,
      currency: "USD",
      event_callback: () => {
        window.clearTimeout(timeout);
        done();
      },
      ...metadata,
    });
  });

export const QuickQuoteForm = ({
  campaign,
  variant = "section",
  redirectTo = "/thank-you?type=quick-quote",
  defaultLocation = "",
  wideLayout = false,
  className,
}: QuickQuoteFormProps) => {
  const [form, setForm] = useState({
    ...initialState,
    location: defaultLocation,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleChange = (field: keyof typeof initialState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.location) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await submitQuoteForm({
        name: form.name,
        phone: form.phone,
        email: form.email,
        pickupLocation: form.location,
        dropoffLocation: "",
        vehicleType: "",
        serviceType: campaign === "C2" ? "heavy-duty" : "light-medium",
        notes: "",
        urgency: "",
      });

      await waitForAdsConversion({ campaign, source: "landing_page" });
      if (typeof window !== "undefined") {
        window.gtag?.("event", "quote_submit", {
          send_to: "AW-17927335103",
          campaign,
          source: "landing_page",
        });
      }

      toast({
        title: "Request received",
        description: "We will contact you shortly with a quick quote.",
      });
      setForm({
        ...initialState,
        location: defaultLocation,
      });

      navigate(redirectTo);
    } catch (error) {
      toast({
        title: "Submission failed",
        description: `Please try again or call ${PRIMARY_DISPATCH_PHONE_DISPLAY}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const campaignKey = campaign.replace(/[^a-zA-Z0-9_-]/g, "-");

  const narrow = variant === "hero" ? "max-w-md" : wideLayout ? "max-w-none" : "max-w-md";
  const wrapperClasses =
    variant === "hero"
      ? `bg-card/95 border border-border rounded-2xl p-6 md:p-7 shadow-lg backdrop-blur ${narrow} w-full mx-auto`
      : `bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm ${narrow} w-full mx-auto`;

  return (
    <section aria-label="Quick quote form" className={cn("w-full", className)}>
      <div className={wrapperClasses}>
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
          {campaign === "C2" ? "Send Your Truck or Equipment Details" : "60-Second Quick Tow Quote"}
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Share a few details and we will call or email you back with next steps and scope. No obligation.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            <div>
              <Label htmlFor={`qq-name-${campaignKey}`}>Name *</Label>
              <Input
                id={`qq-name-${campaignKey}`}
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Your name"
                className="h-11 md:h-12"
                required
              />
            </div>
            <div>
              <Label htmlFor={`qq-phone-${campaignKey}`}>Phone Number *</Label>
              <Input
                id={`qq-phone-${campaignKey}`}
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="(650) 881-2400"
                className="h-11 md:h-12"
                required
              />
            </div>
            <div>
              <Label htmlFor={`qq-email-${campaignKey}`}>Email *</Label>
              <Input
                id={`qq-email-${campaignKey}`}
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="you@example.com"
                className="h-11 md:h-12"
                required
              />
            </div>
            <div>
              <Label htmlFor={`qq-location-${campaignKey}`}>Location *</Label>
              <Input
                id={`qq-location-${campaignKey}`}
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="City or city + ZIP"
                className="h-11 md:h-12"
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            variant="hero"
            className="w-full mt-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Request Quick Quote"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default QuickQuoteForm;

