import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link as RouterLink } from "react-router-dom";

import {
  BarChart3,
  Globe,
  Palette,
  MapPin,
  Share2,
  Search,
  TrendingUp,
  Users,
  Eye,
  MousePointerClick,
} from "lucide-react";

export const Dashboard = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Your Business Growth
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Command Center
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monitor your online presence, track performance, and manage all your
            digital marketing efforts from one powerful dashboard.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Main Dashboard Preview */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <span>Performance Overview</span>
                </CardTitle>
                <CardDescription>
                  Real-time insights into your business growth
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {/* Dashboard Mockup */}
                <div className="p-6 bg-gradient-to-br from-accent to-muted">
                  <div className="bg-background rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-primary rounded flex items-center justify-center">
                          <BarChart3 className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-bold bg-gradient-primary bg-clip-text text-transparent">
                          GROWTHSUITE
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Last 30 days
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-accent rounded-lg p-4">
                        <div className="text-lg font-bold text-foreground">
                          $24,847
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Revenue
                        </div>
                        <div className="text-xs text-success flex items-center mt-1">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +32%
                        </div>
                      </div>
                      <div className="bg-accent rounded-lg p-4">
                        <div className="text-lg font-bold text-foreground">
                          1,247
                        </div>
                        <div className="text-xs text-muted-foreground">
                          New Customers
                        </div>
                        <div className="text-xs text-success flex items-center mt-1">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +18%
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-foreground">
                          Website Traffic
                        </span>
                        <span className="text-xs text-muted-foreground">
                          85%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-gradient-primary h-2 rounded-full"
                          style={{ width: "85%" }}></div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-foreground">
                          SEO Rankings
                        </span>
                        <span className="text-xs text-muted-foreground">
                          78%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-gradient-primary h-2 rounded-full"
                          style={{ width: "78%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Cards */}
          <div className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Website Visitors
                    </p>
                    <p className="text-2xl font-bold">12,847</p>
                    <p className="text-sm text-success flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      +23% this month
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      New Customers
                    </p>
                    <p className="text-2xl font-bold">347</p>
                    <p className="text-sm text-success flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      +18% this week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Conversion Rate
                    </p>
                    <p className="text-2xl font-bold">4.2%</p>
                    <p className="text-sm text-success flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      +0.8% improved
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                    <MousePointerClick className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEO Progress Section */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="w-5 h-5 text-primary" />
                <span>SEO Performance</span>
              </CardTitle>
              <CardDescription>
                Your search engine optimization progress
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Keyword Rankings</span>
                  <span className="text-sm text-muted-foreground">78/100</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Site Speed</span>
                  <span className="text-sm text-muted-foreground">92/100</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">
                    Mobile Optimization
                  </span>
                  <span className="text-sm text-muted-foreground">95/100</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>

              <Button className="w-full">
                <RouterLink to="/seo-report-demo">
                  View Full SEO Report
                </RouterLink>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Local Presence</span>
              </CardTitle>
              <CardDescription>
                Your visibility in local search results
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-accent rounded-lg">
                <div>
                  <p className="font-medium">Google My Business</p>
                  <p className="text-sm text-muted-foreground">
                    Optimized & Verified
                  </p>
                </div>
                <div className="w-3 h-3 bg-success rounded-full"></div>
              </div>

              <div className="flex justify-between items-center p-4 bg-accent rounded-lg">
                <div>
                  <p className="font-medium">Local Citations</p>
                  <p className="text-sm text-muted-foreground">
                    47 active listings
                  </p>
                </div>
                <div className="w-3 h-3 bg-success rounded-full"></div>
              </div>

              <div className="flex justify-between items-center p-4 bg-accent rounded-lg">
                <div>
                  <p className="font-medium">Customer Reviews</p>
                  <p className="text-sm text-muted-foreground">
                    4.8/5 (234 reviews)
                  </p>
                </div>
                <div className="w-3 h-3 bg-success rounded-full"></div>
              </div>

              {/* <Button className="w-full">
                <RouterLink to="/manage">
                  Manage Local Setiings
                </RouterLink>
              </Button> */}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
