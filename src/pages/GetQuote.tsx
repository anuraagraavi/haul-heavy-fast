import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, MessageCircle, FileText, Upload, Clock, Shield, DollarSign } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitQuoteForm } from "@/lib/formSubmission";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { PRIMARY_DISPATCH_E164, PRIMARY_DISPATCH_PHONE_DISPLAY, PRIMARY_DISPATCH_TEL_HREF } from "@/data/screenshotDispatchHubs";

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

const GetQuote = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    pickupLocation: "",
    dropoffLocation: "",
    vehicleType: "",
    serviceType: "",
    notes: "",
    urgency: "",
    website: "", // honeypot field
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [fileUrls, setFileUrls] = useState<string[]>([]);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(files);
    
    if (files.length === 0) return;

    // Client-side validation before upload
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
    
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast({
          title: "File Too Large",
          description: `${file.name} exceeds 10MB limit.`,
          variant: "destructive",
        });
        return;
      }
      if (!ALLOWED_TYPES.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: `${file.name} is not an allowed file type. Only images and PDFs are accepted.`,
          variant: "destructive",
        });
        return;
      }
    }

    try {
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await supabase.functions.invoke('upload-file', {
          body: formData,
        });

        if (response.error) {
          throw new Error(response.error.message || 'Upload failed');
        }

        if (!response.data?.path) {
          throw new Error('No file path returned');
        }

        // Return the storage path (not URL) - send-email will handle access
        return response.data.path;
      });

      const paths = await Promise.all(uploadPromises);
      setFileUrls(paths);
    } catch (error) {
      console.error('Error uploading files:', error);
      toast({
        title: "Upload Failed",
        description: "Failed to upload files. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitQuoteForm({ ...formData, attachments: fileUrls });
      await waitForAdsConversion({ source: "get_quote_page" });
      if (typeof window !== "undefined") {
        window.gtag?.("event", "quote_submit", {
          send_to: "AW-17927335103",
          source: "get_quote_page",
        });
      }
      toast({
        title: "Quote Request Submitted!",
        description: "We'll get back to you within 15 minutes. Check your email for confirmation.",
      });
      navigate('/thank-you?type=quote');
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: `Please try again or call us directly at ${PRIMARY_DISPATCH_PHONE_DISPLAY}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description: "No hidden fees or surprise charges. You'll know the exact cost upfront."
    },
    {
      icon: Clock,
      title: "Fast Response",
      description: "Most quotes processed within 15 minutes during business hours."
    },
    {
      icon: Shield,
      title: "No Obligation",
      description: "Get your quote with no commitment. Compare and decide what's best for you."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Free Towing Quote San Francisco - Instant Pricing | Heavy Haulers Bay Area</title>
        <meta name="description" content="Get a free, transparent towing quote in San Francisco Bay Area. No hidden fees, fast response within 15 minutes. Light, medium, and heavy-duty towing quotes available 24/7." />
        <meta name="keywords" content="free towing quote San Francisco, towing price estimate Bay Area, transparent towing pricing, emergency towing quote, heavy duty towing quote, commercial towing estimate" />
        <link rel="canonical" href="https://heavytowpro.com/get-a-quote" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Free Towing Quote San Francisco - Instant Pricing | Heavy Haulers" />
        <meta property="og:description" content="Get transparent, upfront towing pricing in San Francisco Bay Area. No hidden fees, fast quotes, professional service." />
        <meta property="og:url" content="https://heavytowpro.com/get-a-quote" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Free Towing Quote San Francisco - Instant Pricing" />
        <meta name="twitter:description" content="Get transparent towing quotes in San Francisco Bay Area. No hidden fees, professional service." />
        
        {/* Local business geo-targeting */}
        <meta name="geo.region" content="US-CA" />
        <meta name="geo.placename" content="San Francisco, CA" />
        <meta name="geo.position" content="37.7749;-122.4194" />
        
        {/* Schema.org JSON-LD for Service Pricing */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Towing Quote Request",
            "description": "Free, transparent towing quotes for San Francisco Bay Area",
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
            "areaServed": [
              "San Francisco County, CA",
              "San Mateo County, CA",
              "Alameda County, CA", 
              "Santa Clara County, CA"
            ],
            "serviceType": "Vehicle Towing Quote",
            "offers": {
              "@type": "Offer",
              "name": "Free Towing Quote",
              "description": "Transparent pricing with no hidden fees",
              "availability": "https://schema.org/InStock"
            }
          })}
        </script>
      </Helmet>
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Get Your
                <span className="bg-gradient-primary bg-clip-text text-transparent ml-2">
                  Free Quote
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Get transparent, upfront pricing for your towing needs. Our team will provide 
                a detailed quote based on your specific situation - no hidden fees, no surprises.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={index} className="text-center">
                      <IconComponent className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Quote Form Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Form */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Quote Request Form</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contact Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="(650) 881-2400"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                      />
                    </div>

                    {/* Location Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="pickup">Pickup Location *</Label>
                        <Input
                          id="pickup"
                          value={formData.pickupLocation}
                          onChange={(e) => handleInputChange("pickupLocation", e.target.value)}
                          placeholder="Street address or intersection"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="dropoff">Drop-off Location</Label>
                        <Input
                          id="dropoff"
                          value={formData.dropoffLocation}
                          onChange={(e) => handleInputChange("dropoffLocation", e.target.value)}
                          placeholder="Destination address (optional)"
                        />
                      </div>
                    </div>

                    {/* Service Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="vehicle-type">Vehicle Type *</Label>
                        <Select onValueChange={(value) => handleInputChange("vehicleType", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select vehicle type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="car">Car / Sedan</SelectItem>
                            <SelectItem value="suv">SUV / Crossover</SelectItem>
                            <SelectItem value="motorcycle">Motorcycle</SelectItem>
                            <SelectItem value="van">Van / Cargo Vehicle</SelectItem>
                            <SelectItem value="truck">Pickup Truck</SelectItem>
                            <SelectItem value="box-truck">Box Truck</SelectItem>
                            <SelectItem value="rv">RV / Motorhome</SelectItem>
                            <SelectItem value="semi">Semi-truck / Tractor-trailer</SelectItem>
                            <SelectItem value="bus">Bus / Coach</SelectItem>
                            <SelectItem value="equipment">Heavy Equipment</SelectItem>
                            <SelectItem value="other">Other (specify in notes)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="service-type">Service Type *</Label>
                        <Select onValueChange={(value) => handleInputChange("serviceType", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select service needed" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard-tow">Standard Towing</SelectItem>
                            <SelectItem value="flatbed">Flatbed Service</SelectItem>
                            <SelectItem value="wheel-lift">Wheel Lift Towing</SelectItem>
                            <SelectItem value="heavy-duty">Heavy-Duty Hauling</SelectItem>
                            <SelectItem value="recovery">Recovery / Winch-out</SelectItem>
                            <SelectItem value="transport">Vehicle Transport</SelectItem>
                            <SelectItem value="private-property">Private Property Removal</SelectItem>
                            <SelectItem value="not-sure">Not Sure (help me choose)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="urgency">When do you need service?</Label>
                      <Select onValueChange={(value) => handleInputChange("urgency", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select timeframe" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="emergency">Emergency (ASAP)</SelectItem>
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="tomorrow">Tomorrow</SelectItem>
                          <SelectItem value="this-week">This Week</SelectItem>
                          <SelectItem value="next-week">Next Week</SelectItem>
                          <SelectItem value="flexible">Flexible / Planning Ahead</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="notes">Additional Details</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange("notes", e.target.value)}
                        placeholder="Any special circumstances, vehicle conditions, or additional information that would help us provide an accurate quote..."
                        rows={4}
                      />
                    </div>

                    {/* File Upload */}
                    <div>
                      <Label htmlFor="images">Photos (Optional)</Label>
                      <div className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload photos of your vehicle or situation to help us provide a more accurate quote
                        </p>
                        <input
                          type="file"
                          multiple
                          accept="image/*,.pdf,.doc,.docx"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload"
                        />
                        <Button variant="outline" size="sm" type="button" asChild>
                          <label htmlFor="file-upload" className="cursor-pointer">
                            Choose Files
                          </label>
                        </Button>
                        {uploadedFiles.length > 0 && (
                          <div className="mt-3 text-left">
                            <p className="text-sm text-muted-foreground mb-2">Uploaded files:</p>
                            <ul className="text-xs space-y-1">
                              {uploadedFiles.map((file, index) => (
                                <li key={index} className="text-foreground">
                                  {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Honeypot field - hidden from users */}
                    <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
                      <Label htmlFor="website">Website (leave blank)</Label>
                      <Input
                        id="website"
                        type="text"
                        value={formData.website}
                        onChange={(e) => handleInputChange("website", e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* Submit Buttons */}
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <Button type="submit" variant="hero" className="flex-1 h-12 sm:h-12 text-base sm:text-lg font-bold px-6 sm:px-8" disabled={isSubmitting}>
                        <FileText className="w-5 h-5 mr-2" />
                        {isSubmitting ? "Submitting..." : "Get My Quote"}
                      </Button>
                      <Button type="button" variant="outline" size="lg" asChild>
                        <a href={PRIMARY_DISPATCH_TEL_HREF}>
                          <Phone className="w-5 h-5 mr-2" />
                          Call Instead
                        </a>
                      </Button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Emergency Contact */}
                <div className="bg-gradient-primary rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4">Need Help Right Now?</h3>
                  <p className="mb-4 text-white/90">
                    For immediate assistance or emergency situations, skip the form and call us directly.
                  </p>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full bg-white text-primary border-white hover:bg-gray-100 min-h-[40px]" asChild>
                      <a href={PRIMARY_DISPATCH_TEL_HREF}>
                        <Phone className='w-4 h-4 mr-2' />
                        {PRIMARY_DISPATCH_PHONE_DISPLAY}
                      </a>
                    </Button>
                    <Button variant="secondary" className="w-full" asChild>
                      <a href="/contact">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Contact Form
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Quote Process */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">How It Works</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Submit Details</p>
                        <p className="text-xs text-muted-foreground">Fill out the form with your situation</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Quick Review</p>
                        <p className="text-xs text-muted-foreground">Our team reviews and prepares your quote</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Receive Quote</p>
                        <p className="text-xs text-muted-foreground">Get your detailed quote within 15 minutes</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing Promise */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Our Pricing Promise</h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-success" />
                      <span className="text-muted-foreground">No hidden fees or charges</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-success" />
                      <span className="text-muted-foreground">Transparent, upfront pricing</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-success" />
                      <span className="text-muted-foreground">Quote valid for 7 days</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default GetQuote;