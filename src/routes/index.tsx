import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { CustomCursor } from "@/components/landing/CustomCursor";
import { ScrollProgress } from "@/components/landing/ScrollProgress";
import { Hero } from "@/components/landing/Hero";
import { ClickStory } from "@/components/landing/ClickStory";
import { WhySection } from "@/components/landing/WhySection";

import { Process } from "@/components/landing/Process";
import { Pricing } from "@/components/landing/Pricing";
import { Guarantees } from "@/components/landing/Guarantees";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { BudgetModal } from "@/components/landing/BudgetModal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-background text-foreground">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <ClickStory />
      <WhySection />
      
      <Process />
      <Pricing />
      <Guarantees />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <BudgetModal />
    </main>
  );
}
