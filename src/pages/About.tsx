import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Target, 
  Heart, 
  TrendingUp, 
  Award, 
  Zap,
  ArrowRight,
  Star,
  Globe,
  Shield,
  Clock,
  BarChart3
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function About() {
  const stats = [
    { label: "Active Businesses", value: "10,000+", icon: Users },
    { label: "Countries Served", value: "25+", icon: Globe },
    { label: "Average ROI Increase", value: "247%", icon: TrendingUp },
    { label: "Customer Satisfaction", value: "98%", icon: Star }
  ];

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description: "Every feature we build is designed to deliver measurable business growth for our customers."
    },
    {
      icon: Heart,
      title: "Customer-Centric",
      description: "We put small business owners at the heart of everything we do, ensuring tools that truly serve their needs."
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Your business data is protected with enterprise-grade security and privacy measures."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We continuously evolve our platform with cutting-edge technology and industry best practices."
    }
  ];

  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Founder",
      bio: "Former Google executive with 15+ years in digital marketing and business growth.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO",
      bio: "Ex-Shopify engineer specializing in scalable SaaS platforms and SEO technology.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Emily Davis",
      role: "Head of Product",
      bio: "Product strategist focused on small business needs and user experience design.",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center space-x-2 bg-accent border border-border rounded-full px-4 py-2">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Founded in 2021
                  </span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Empowering Small
                  <span className="block bg-gradient-primary bg-clip-text text-transparent">
                    Businesses to Thrive
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed">
                  GrowthSuite was born from the belief that every small business deserves 
                  access to enterprise-level digital marketing tools. We're on a mission 
                  to level the playing field and help local businesses compete online.
                </p>
                
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                  Join Our Mission
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              
              <div className="relative">
                <div className="rounded-2xl shadow-2xl border border-border bg-card overflow-hidden">
                  <div className="p-8 bg-gradient-to-br from-accent to-muted">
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
                        <Badge className="bg-success text-success-foreground">Active</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-accent rounded-lg p-4">
                          <div className="text-2xl font-bold text-foreground">10K+</div>
                          <div className="text-sm text-muted-foreground">Businesses</div>
                        </div>
                        <div className="bg-accent rounded-lg p-4">
                          <div className="text-2xl font-bold text-foreground">25+</div>
                          <div className="text-sm text-muted-foreground">Countries</div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">Platform Growth</span>
                          <span className="text-sm text-success">+247%</span>
                        </div>
                        <Progress value={95} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 bg-gradient-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                  Our Story
                </h2>
                <p className="text-xl text-muted-foreground">
                  How we became the go-to platform for small business growth
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">The Problem We Solved</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In 2020, we watched thousands of small businesses struggle to adapt to 
                    the digital-first world. Complex tools, expensive agencies, and fragmented 
                    solutions made it nearly impossible for local businesses to compete online.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We knew there had to be a better way. So we set out to build a platform 
                    that would give small businesses the same powerful tools that enterprise 
                    companies use, but in a simple, affordable, and integrated package.
                  </p>
                  
                  <div className="flex items-center space-x-4 p-4 bg-accent rounded-lg">
                    <Clock className="w-8 h-8 text-primary" />
                    <div>
                      <h4 className="font-semibold">3+ Years of Innovation</h4>
                      <p className="text-sm text-muted-foreground">Continuously improving based on customer feedback</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="rounded-xl shadow-lg border border-border bg-card overflow-hidden">
                    <div className="p-6 bg-gradient-to-br from-accent to-muted">
                      <div className="bg-background rounded-lg shadow-md p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-6 h-6 bg-gradient-primary rounded flex items-center justify-center">
                              <BarChart3 className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <span className="font-bold bg-gradient-primary bg-clip-text text-transparent text-sm">
                              GROWTHSUITE
                            </span>
                          </div>
                          <Badge variant="secondary" className="text-xs">Analytics</Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-foreground">SEO Score</span>
                            <span className="text-xs font-medium text-foreground">78/100</span>
                          </div>
                          <Progress value={78} className="h-1.5" />
                          
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-foreground">Site Speed</span>
                            <span className="text-xs font-medium text-foreground">92/100</span>
                          </div>
                          <Progress value={92} className="h-1.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Our Values
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide everything we do at GrowthSuite
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 bg-gradient-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Leadership Team
              </h2>
              <p className="text-xl text-muted-foreground">
                Meet the experienced leaders driving GrowthSuite forward
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {teamMembers.map((member, index) => (
                <Card key={index} className="border-0 shadow-lg text-center">
                  <CardHeader>
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full rounded-full object-cover border-4 border-primary/20"
                      />
                    </div>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <Badge variant="secondary" className="mt-2">
                      {member.role}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {member.bio}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Ready to Grow
                <span className="block bg-gradient-primary bg-clip-text text-transparent">
                  Your Business?
                </span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of businesses already growing with GrowthSuite. 
                Start your free trial today and see the difference our platform can make.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" size="lg">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}