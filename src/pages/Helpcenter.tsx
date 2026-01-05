import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const HelpCenterPage = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50 py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        
        {/* Back Button */}
        <div className="mb-8">
          <Button
            variant="ghost"
            className="flex items-center space-x-2 text-muted-foreground hover:text-primary"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent mb-6">
          Help Center
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Find quick answers to your most common questions.  
          We’re here to make your GrowthSuite journey smooth ✨
        </p>

        {/* FAQs */}
        <div className="space-y-6">
          <Accordion type="single" collapsible>
            <AccordionItem value="account" className="rounded-2xl shadow-md bg-white/70 backdrop-blur-sm border p-4">
              <AccordionTrigger className="text-lg font-medium">How do I create an account?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Click on the <strong>Sign Up</strong> button, enter your details,
                and you’ll be ready to start your free trial.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="trial" className="rounded-2xl shadow-md bg-white/70 backdrop-blur-sm border p-4">
              <AccordionTrigger className="text-lg font-medium">Is the 14-day free trial really free?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes ✅ You get access to all tools for 14 days without any charges.
                You can cancel anytime before upgrading.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="support" className="rounded-2xl shadow-md bg-white/70 backdrop-blur-sm border p-4">
              <AccordionTrigger className="text-lg font-medium">How can I contact support?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                You can reach out through the <strong>Contact</strong> page or email us at{" "}
                <a href="mailto:support@growthsuite.com" className="text-primary underline">
                  support@growthsuite.com
                </a>.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default HelpCenterPage;
