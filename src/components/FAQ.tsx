import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How quickly can you respond to emergency calls?",
      answer: "Once you approve the quote, our average dispatch time is under 15 minutes in our typical service area under normal conditions. Remote or unusual calls can take longer, and your dispatcher gives you an ETA on the call. Our dispatch team is available 24/7."
    },
    {
      question: "What types of vehicles can you tow?",
      answer: "We handle everything from motorcycles and cars to semi-trucks and heavy equipment. Our fleet includes light-duty, medium-duty, and heavy-duty tow trucks with rotator capabilities for complex recovery operations."
    },
    {
      question: "Do you provide transparent pricing?",
      answer: "Absolutely. We provide upfront, honest pricing with no hidden fees. You'll know the cost before we begin any work, and we stand behind our transparent pricing policy."
    },
    {
      question: "Which areas do you serve?",
      answer: "We serve all five Bay Area counties: San Francisco, San Mateo, Alameda, Santa Clara, and Contra Costa. This includes major cities like San Francisco, Oakland, San Jose, Walnut Creek, and hundreds of smaller communities throughout the Bay Area."
    },
    {
      question: "Do you offer fleet services for businesses?",
      answer: "Yes. We tow commercial vehicles and work trucks for businesses through the same 24/7 dispatch line. Call us to talk through your vehicles and how often you need service."
    },
    {
      question: "Are you available 24/7?",
      answer: "Yes, our emergency dispatch operates 24/7, 365 days a year. Whether it's 3 AM or a holiday, we're here when you need us most."
    },
    {
      question: "Do you handle luxury and exotic vehicles?",
      answer: "Absolutely. We specialize in high-value vehicle transport with soft-tie systems, specialized equipment for low-clearance vehicles, and operators trained in luxury car handling."
    },
    {
      question: "What should I do while waiting for the tow truck?",
      answer: "Stay safe and visible. If possible, move your vehicle to the shoulder, turn on hazard lights, and exit on the side away from traffic. Stay in a safe location and keep your phone charged to communicate with our dispatch team."
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked
              <span className="bg-gradient-primary bg-clip-text text-transparent ml-2">
                Questions
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Quick answers to common questions about our towing services.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg overflow-hidden"
              >
                <AccordionTrigger className="text-left p-6 hover:bg-muted/20 transition-colors [&[data-state=open]>svg]:rotate-180">
                  <h3 className="text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </h3>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;