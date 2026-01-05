import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ToolsSection } from "@/components/ToolsSection";
import { Dashboard } from "@/components/Dashboard";
import { PricingSection } from "@/components/PricingSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ToolsSection />
        <Dashboard />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
