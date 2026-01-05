import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { 
  BarChart3, 
  Globe, 
  Palette, 
  MapPin, 
  Share2, 
  Search,
  ArrowRight,
  Zap
} from "lucide-react";
import { Link as RouterLink } from "react-router-dom";

const tools = [
  {
    icon: Search,
    title: "SEO Analyzer",
    description: "Comprehensive SEO audit with actionable insights to boost your search rankings.",
    features: ["Keyword research", "Technical SEO audit", "Competitor analysis", "Ranking tracker"],
    moreInfo: "Our SEO Analyzer helps you understand exactly how your site performs in search engines, highlights issues, and gives clear steps to improve visibility and traffic.",
    color: "text-blue-500"
  },
  {
    icon: Globe,
    title: "Website Builder",
    description: "Create stunning, mobile-responsive websites.",
    features: ["Mobile optimization", "Custom domains", "SSL certificates"],
    moreInfo: "Easily build professional websites with drag & drop functionality, custom domains, and enterprise-grade security.",
    color: "text-purple-500"
  },
  {
    icon: Palette,
    title: "AI Flyer Generator",
    description: "Design professional marketing materials with AI-powered creativity.",
    features: ["Brand consistency", "Social formats"],
    moreInfo: "Generate high-quality flyers and marketing assets in seconds using AI, while keeping your brand’s identity consistent.",
    color: "text-pink-500"
  },
  {
    icon: MapPin,
    title: "Local Map Presence",
    description: "Get discovered by local customers with optimized map listings.",
    features: ["Google My Business", "Local citations", "Review management", "Location tracking"],
    moreInfo: "Boost your visibility in local searches by optimizing your business across maps and review platforms.",
    color: "text-green-500"
  },
  {
    icon: Share2,
    title: "Social Ad Creator",
    description: "Generate high-converting social media ads for all major platforms.",
    features: ["Multi-platform support", "A/B testing", "Performance analytics", "Auto-optimization"],
    moreInfo: "Quickly design ads tailored for Facebook, Instagram, and other platforms with AI-driven optimization.",
    color: "text-orange-500"
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track your growth with comprehensive analytics and reporting.",
    features: ["Real-time data", "Custom reports", "ROI tracking", "Goal setting"],
    moreInfo: "Visualize your performance across channels in one place. Make smarter decisions with real-time analytics.",
    color: "text-indigo-500"
  }
];

export const ToolsSection = () => {
  const [openTool, setOpenTool] = useState<number | null>(null);

  return (
    <section id="tools" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Everything Your Business
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Needs to Thrive
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our integrated suite of tools helps small businesses build a powerful online presence 
            and attract more customers across all digital channels.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                    <tool.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                  </div>
                </div>
                <CardDescription className="text-base">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {tool.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  onClick={() => setOpenTool(index)}
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                       <RouterLink to="/login">
                         <Button className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                           Try this services for free for 14 days
                         </Button>
                       </RouterLink>
          </Button>
        </div>
      </div>

      {/* Modal */}
      {openTool !== null && (() => {
        const Icon = tools[openTool].icon;
        return (
          <Dialog open={openTool !== null} onOpenChange={() => setOpenTool(null)}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-3">
                  <Icon className="w-6 h-6 text-primary" />
                  <span>{tools[openTool].title}</span>
                </DialogTitle>
                <DialogDescription>
                  {tools[openTool].moreInfo}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <ul className="space-y-2">
                  {tools[openTool].features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="w-full mt-6 bg-gradient-primary">
                  Start Using {tools[openTool].title}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        );
      })()}
    </section>
  );
};
