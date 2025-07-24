import OurCultureSection from "@/components/our-culture/OurCultureSection";
import CorePillarsSection from "@/components/our-culture/CorePillarsSection";
import CultureSlider from "@/components/our-culture/CultureSlider";
import TestimonialsSection from "@/components/our-culture/TestimonialsSection";
import ClosingNoteSection from "@/components/our-culture/ClosingNoteSection";

export default function OurCulturePage() {
  return (
    <div className="bg-black min-h-screen w-full">
      <OurCultureSection />
      <CorePillarsSection />
      <CultureSlider />
      <TestimonialsSection />
      <ClosingNoteSection />
    </div>
  );
}