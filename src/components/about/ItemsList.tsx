import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function ItemsList() {
  const testimonials = [
    {
      quote:
        "Seamlessly gather leads from WhatsApp, phone, voice, and email—no manual work required.",
      name: "Multichannel Lead Capture",
      designation: "",
      src: "/multi.webp",
    },
    {
      quote:
        "AI automatically prioritizes your hottest leads based on engagement and buyer behavior.",
      name: "Intelligent Lead Scoring",
      designation: "",
      src: "/lead.jpg",
    },
    {
      quote:
        "Let AI handle follow-ups, qualification, and routing—saving time and boosting conversion.",
      name: "Smart Property Matching",
      designation: "",
      src: "/property.jpeg",
    },
    {
      quote:
        "Outstanding support and robust features. It's rare to find a product that delivers on all its promises.",
      name: "Fully Automated Workflow",
      designation: "",
      src: "/auto.jpeg",
    },
    
  ];
  return <AnimatedTestimonials testimonials={testimonials} />;
}
