import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Globe, MapPin, Palette, Search, Star, TrendingUp, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-accent border border-border rounded-full px-4 py-2">
              <Star className="w-4 h-4 text-warning fill-current" />
              <span className="text-sm font-medium text-foreground">
                Trusted by 10,000+ businesses
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-foreground">
              Grow Your Business
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Online Presence
              </span>
            </h1>
            
            <p className="text-xl text-foreground/80 leading-relaxed max-w-xl">
              Everything your small business needs to dominate online: SEO optimization, 
              website building, stunning flyers, map visibility, and social media ads - all in one platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
              >
                <Link to="/signup">
                  Start Your Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
            
            {/* Feature Icons */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="flex items-center space-x-2 text-foreground/70">
                <Search className="w-5 h-5 text-primary" />
                <span className="text-sm">SEO Tools</span>
              </div>
              <div className="flex items-center space-x-2 text-foreground/70">
                <Globe className="w-5 h-5 text-primary" />
                <span className="text-sm">Website Builder</span>
              </div>
              <div className="flex items-center space-x-2 text-foreground/70">
                <Palette className="w-5 h-5 text-primary" />
                <span className="text-sm">Design Tools</span>
              </div>
              <div className="flex items-center space-x-2 text-foreground/70">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm">Map Presence</span>
              </div>
            </div>
          </div>
          
          {/* Right Column - Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-card">
              {/* Dashboard Mockup */}
              <div className="p-8 bg-gradient-to-br from-card to-accent">
                <div className="bg-background rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                        GROWTHSUITE
                      </span>
                    </div>
                    <Badge className="bg-success text-success-foreground">Live</Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-accent rounded-lg p-4">
                      <div className="text-2xl font-bold text-foreground">12.8K</div>
                      <div className="text-sm text-muted-foreground">Visitors</div>
                      <div className="text-xs text-success flex items-center mt-1">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +23%
                      </div>
                    </div>
                    <div className="bg-accent rounded-lg p-4">
                      <div className="text-2xl font-bold text-foreground">347</div>
                      <div className="text-sm text-muted-foreground">Leads</div>
                      <div className="text-xs text-success flex items-center mt-1">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +18%
                      </div>
                    </div>
                    <div className="bg-accent rounded-lg p-4">
                      <div className="text-2xl font-bold text-foreground">4.2%</div>
                      <div className="text-sm text-muted-foreground">CVR</div>
                      <div className="text-xs text-success flex items-center mt-1">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +0.8%
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">SEO Performance</span>
                      <span className="text-sm text-muted-foreground">78/100</span>
                    </div>
                    <Progress value={78} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">Local Visibility</span>
                      <span className="text-sm text-muted-foreground">92/100</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-success text-success-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
              <BarChart3 className="w-4 h-4 inline mr-2" />
              +247% Growth
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-card border border-border px-4 py-3 rounded-lg shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Business Ranking</div>
                  <div className="text-xs text-muted-foreground">#1 in Local Search</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
