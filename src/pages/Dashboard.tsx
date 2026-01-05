import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Zap,
  Search,
  Globe,
  Palette,
  MapPin,
  BarChart3,
  Star,
  ArrowRight,
  Bell
} from "lucide-react";

/**
 * GrowthSuite Dashboard (public view)
 * - Shows a polished dashboard UI similar to your mockup
 * - If user is NOT authenticated, the "real data" region is blurred and CTA shown
 *
 * TODO: Replace isAuthenticated with real auth state (e.g. Supabase session)
 */

export default function Dashboard() {
  // toggle this when auth is wired up; false = show gated view
  const [isAuthenticated] = useState(false);

  // demo values (visible even in public demo, but blurred when not authed)
  const demo = {
    seoScore: 78,
    visitors: 12345,
    local: { google: "Verified", bing: "Not Verified", yelp: "Not Listed" },
    growth: "+247%",
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-10">
        {/* Top row: greeting + quick controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-foreground">
              Welcome back,
              <span className="block text-primary text-4xl lg:text-5xl">John Doe</span>
            </h1>
            <p className="text-sm text-muted-foreground">Here’s a quick overview of your growth</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="inline-flex items-center gap-2 bg-accent/60 px-3 py-2 rounded-full border border-border">
              <Star className="w-4 h-4 text-warning" />
              <span className="text-sm">Free 14-day trial available</span>
            </div>

            <Button variant="ghost" className="px-3 py-2 flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </Button>

            {!isAuthenticated ? (
              <Link to="/signup">
                <Button className="bg-gradient-primary shadow-glow">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            ) : (
              <Link to="/account">
                <Button variant="outline">Account</Button>
              </Link>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar (left) */}
          <aside className="col-span-1 hidden lg:block">
            <nav className="space-y-2 sticky top-24">
              <Link to="/dashboard" className="block p-3 rounded-xl bg-card shadow-sm border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Dashboard</div>
                    <div className="text-xs text-muted-foreground">Overview</div>
                  </div>
                </div>
              </Link>

              <Link to="/seo-reports" className="block p-3 rounded-xl hover:bg-card transition-colors border border-border">
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-primary" />
                  <span>SEO Reports</span>
                </div>
              </Link>

              <Link to="/website-builder" className="block p-3 rounded-xl hover:bg-card transition-colors border border-border">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <span>Website Builder</span>
                </div>
              </Link>

              <Link to="/flyer" className="block p-3 rounded-xl hover:bg-card transition-colors border border-border">
                <div className="flex items-center gap-3">
                  <Palette className="w-5 h-5 text-primary" />
                  <span>Flyer Generator</span>
                </div>
              </Link>

              <Link to="/local-listings-demo" className="block p-3 rounded-xl hover:bg-card transition-colors border border-border">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Local Presence</span>
                </div>
              </Link>

              <Link to="/ads" className="block p-3 rounded-xl hover:bg-card transition-colors border border-border">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <span>Ads Manager</span>
                </div>
              </Link>

              <Link to="/analytics" className="block p-3 rounded-xl hover:bg-card transition-colors border border-border">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary" />
                  <span>Analytics</span>
                </div>
              </Link>
            </nav>
          </aside>

          {/* Main content */}
          <section className="col-span-3 space-y-6">
            {/* Quick actions */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link to="/seo-reports/run" className="col-span-1">
                <Button className="w-full justify-start gap-3 bg-white border border-border hover:shadow-lg p-4">
                  <Search className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-sm font-medium">Run SEO Audit</div>
                    <div className="text-xs text-muted-foreground">Scan your site</div>
                  </div>
                </Button>
              </Link>

              <Link to="/website-builder/new" className="col-span-1">
                <Button className="w-full justify-start gap-3 bg-white border border-border hover:shadow-lg p-4">
                  <Globe className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-sm font-medium">Create a Website</div>
                    <div className="text-xs text-muted-foreground">Drag & drop editor</div>
                  </div>
                </Button>
              </Link>

              <Link to="/flyer/new" className="col-span-1">
                <Button className="w-full justify-start gap-3 bg-white border border-border hover:shadow-lg p-4">
                  <Palette className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-sm font-medium">Design Flyers</div>
                    <div className="text-xs text-muted-foreground">AI templates</div>
                  </div>
                </Button>
              </Link>
            </div>

            {/* Metrics & cards area (gated when not authenticated) */}
            <div className="relative">
              {/* gating overlay for unauthenticated users */}
              {!isAuthenticated && (
                <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-full bg-background/60 backdrop-blur-sm rounded-2xl" />
                </div>
              )}

              <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${!isAuthenticated ? "filter blur-sm" : ""}`}>
                {/* SEO Health */}
                <Card className="p-4">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle>SEO Health</CardTitle>
                      <Badge variant="secondary">{demo.seoScore}/100</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-36 h-36 rounded-full border border-border flex items-center justify-center">
                        <div className="text-3xl font-bold">{demo.seoScore}</div>
                      </div>
                      <Progress value={demo.seoScore} className="w-full h-2" />
                      <Button className="w-full bg-primary text-primary-foreground">Improve Now</Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Visitors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Traffic Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-2xl font-bold">{demo.visitors.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Visitors (30d)</div>
                      </div>
                      <div className="text-success text-sm font-medium">{demo.growth}</div>
                    </div>

                    {/* mini chart placeholder */}
                    <div className="w-full h-28 bg-gradient-to-r from-primary/10 to-transparent rounded-lg" />
                  </CardContent>
                </Card>

                {/* Local presence */}
                <Card>
                  <CardHeader>
                    <CardTitle>Local Map Presence</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="w-full h-20 rounded-lg bg-muted flex items-center justify-center text-sm text-muted-foreground">
                        Map preview (locked)
                      </div>

                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li><strong>Google:</strong> {demo.local.google}</li>
                        <li><strong>Bing:</strong> {demo.local.bing}</li>
                        <li><strong>Yelp:</strong> {demo.local.yelp}</li>
                      </ul>

                      <Button className="w-full bg-gradient-primary mt-3">
                        Manage Listings
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* CTA box displayed on top when user not authed */}
              {!isAuthenticated && (
                <div className="absolute inset-0 z-30 flex items-center justify-center">
                  <div className="max-w-xl w-full p-6 bg-white/95 border border-border rounded-2xl shadow-xl text-center">
                    <h3 className="text-xl font-semibold mb-2">See your real data — free for 14 days</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Sign up now to unlock your dashboard with live analytics, synced listings and full tool access.
                    </p>
                    <div className="flex gap-3 justify-center">
                      <Link to="/pricing">
                        <Button variant="outline">View Pricing</Button>
                      </Link>
                      <Link to="/signup">
                        <Button className="bg-gradient-primary shadow-glow">Start Free Trial</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Recent activity / footer widgets */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li>Ran SEO audit — 3 days ago</li>
                    <li>Published website — 2 weeks ago</li>
                    <li>Created flyer template — 1 month ago</li>
                    <li>Synced Google listing — 2 months ago</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Shortcuts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Link to="/seo-reports/run"><Button className="w-full justify-start"><Search className="w-4 h-4 mr-2" />Run Audit</Button></Link>
                    <Link to="/website-builder/new"><Button className="w-full justify-start"><Globe className="w-4 h-4 mr-2" />New Site</Button></Link>
                    <Link to="/flyer/new"><Button className="w-full justify-start"><Palette className="w-4 h-4 mr-2" />Create Flyer</Button></Link>
                    <Link to="/local-listings-demo"><Button className="w-full justify-start"><MapPin className="w-4 h-4 mr-2" />Listings</Button></Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
