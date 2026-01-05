import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowRight, BarChart3, Globe, MapPin, Palette, Search, Zap } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Services = () => {
  const [openModal, setOpenModal] = useState<string | null>(null);

  const handleOpen = (id: string) => setOpenModal(id);
  const handleClose = () => setOpenModal(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center mb-4">Everything Your Business Needs to Thrive</h1>
        <p className="text-xl text-muted-foreground text-center mb-16">
          Our integrated suite of tools helps small businesses build a powerful online presence and attract more customers across all digital channels.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* SEO Analyzer */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">SEO Analyzer</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Comprehensive SEO audit with actionable insights to boost your search rankings.
              </CardDescription>
              <ul className="space-y-2">
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Keyword research</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Technical SEO audit</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Competitor analysis</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Ranking tracker</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0" onClick={() => handleOpen("seo")}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>

          {/* Website Builder */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Website Builder</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Create stunning, mobile-responsive websites in minutes without coding.
              </CardDescription>
              <ul className="space-y-2">
                {/* <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Drag & drop editor</li> */}
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Mobile optimization</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Custom domains</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> SSL certificates</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0" onClick={() => handleOpen("builder")}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>

          {/* AI Flyer Generator */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Flyer Creation</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Design professional marketing materials with AI-powered creativity.
              </CardDescription>
              <ul className="space-y-2">
                {/* <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Smart templates</li> */}
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Brand consistency</li>
                {/* <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> High-res exports</li> */}
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Social formats</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0" onClick={() => handleOpen("flyer")}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>

          {/* Local Map Presence */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Local Map Presence</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Get discovered by local customers with optimized map listings.
              </CardDescription>
              <ul className="space-y-2">
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Google My Business</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Local citations</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Review management</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Location tracking</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0" onClick={() => handleOpen("map")}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>

          {/* Social Ad Creator */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Social Ad Creator</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Generate high-converting social media ads for all major platforms.
              </CardDescription>
              <ul className="space-y-2">
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Multi-platform support</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> A/B testing</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Performance analytics</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Auto-optimization</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0" onClick={() => handleOpen("ads")}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>

          {/* Analytics Dashboard */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Analytics Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Track your growth with comprehensive analytics and reporting.
              </CardDescription>
              <ul className="space-y-2">
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Real-time data</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Custom reports</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> ROI tracking</li>
                <li className="flex items-center"><Zap className="w-4 h-4 mr-2 text-primary" /> Goal setting</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0" onClick={() => handleOpen("analytics")}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="text-center mt-16">
          <Button className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow text-lg px-8 py-6">
            Try All Tools Free for 14 Days <ArrowRight className="w-5 h-5 ml-3" />
          </Button>
        </div>
      </main>
      <Footer />

      {/* Modals */}
      <Dialog open={openModal === "seo"} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>SEO Analyzer</DialogTitle>
            <DialogDescription>
              Deep-dive into your website’s SEO performance. Get keyword opportunities, fix technical issues, and outperform competitors with data-driven insights.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={openModal === "builder"} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Website Builder</DialogTitle>
            <DialogDescription>
              Easily create responsive websites with drag-and-drop tools. No coding required, just publish and grow your online brand instantly.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={openModal === "flyer"} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI Flyer Generator</DialogTitle>
            <DialogDescription>
              Create beautiful, professional marketing flyers in seconds. Customize templates, ensure brand consistency, and export in multiple formats.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={openModal === "map"} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Local Map Presence</DialogTitle>
            <DialogDescription>
              Get discovered by nearby customers with optimized Google Maps listings, accurate business citations, and review management tools.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={openModal === "ads"} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Social Ad Creator</DialogTitle>
            <DialogDescription>
              Generate high-converting ads for Facebook, Instagram, TikTok, and more. Optimize with A/B testing and track performance in real time.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={openModal === "analytics"} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Analytics Dashboard</DialogTitle>
            <DialogDescription>
              Track growth with real-time analytics, ROI reports, and goal tracking. Gain the insights you need to make smarter business decisions.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};
