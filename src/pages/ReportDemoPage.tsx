import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { TrendingUp, Gauge, Rocket, ShieldCheck, ExternalLink, ArrowRight, Zap, Trophy } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// ---- Demo Data ----
const kpi = [
  { label: "Keyword Rankings", value: 78 },
  { label: "Site Speed", value: 92 },
  { label: "Mobile Optimization", value: 95 },
  { label: "Backlinks", value: 64 },
];

const keywordTrend = [
  { month: "Jan", rank: 38 },
  { month: "Feb", rank: 31 },
  { month: "Mar", rank: 27 },
  { month: "Apr", rank: 23 },
  { month: "May", rank: 20 },
  { month: "Jun", rank: 18 },
  { month: "Jul", rank: 15 },
];

const speedBreakdown = [
  { label: "First Contentful Paint", score: 92 },
  { label: "Largest Contentful Paint", score: 88 },
  { label: "Time To Interactive", score: 90 },
  { label: "Cumulative Layout Shift", score: 96 },
];

const deviceSpeed = [
  { name: "Desktop", score: 96 },
  { name: "Mobile", score: 88 },
];

const topKeywords = [
  { keyword: "best coffee shop lagos", position: 6, volume: 2900, change: "+2" },
  { keyword: "fresh roasted coffee", position: 11, volume: 1600, change: "+5" },
  { keyword: "coffee near me", position: 9, volume: 5400, change: "+1" },
  { keyword: "espresso bar victoria island", position: 4, volume: 720, change: "+3" },
  { keyword: "artisan coffee beans", position: 13, volume: 880, change: "+4" },
];

const competitors = [
  { metric: "Avg Rank (Top 20)", you: 12, compA: 9, compB: 15 },
  { metric: "Backlinks", you: 230, compA: 410, compB: 190 },
  { metric: "Domain Authority", you: 34, compA: 42, compB: 28 },
  { metric: "Local Reviews", you: 4.6, compA: 4.3, compB: 4.1 },
];

const pieColors = ["#3b82f6", "#a78bfa", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4"]; // Tailwind-ish hues

export default function SeoReportDemo() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-10 lg:py-16">
        {/* Top banner */}
        <div className="mb-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-accent px-3 py-1 text-sm">
              <Trophy className="h-4 w-4 text-primary" />
              <span>Public demo · No sign‑in required</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground">Detailed SEO Report</h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore a live, interactive sample report to see how GrowthSuite audits your site and turns insights into growth. Try the charts, hover the data points, and compare against competitors.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <a href="#share-demo" className="inline-flex items-center"><ShareIcon />Share demo</a>
            </Button>
            <Button className="bg-gradient-primary shadow-glow" asChild>
              <Link to="/signup" className="inline-flex items-center">Generate My Report <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>

        {/* KPI Summary */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {kpi.map((item) => (
            <Card key={item.label} className="border-0 shadow-md">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{item.label}</CardTitle>
                  <Badge variant="secondary" className="font-medium">{item.value}/100</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={item.value} className="h-2" />
                <CardDescription className="mt-2">Last updated 24h ago</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Keyword trend */}
          <Card className="border-0 shadow-md lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Keyword Performance Over Time</CardTitle>
                  <CardDescription>Average position across 25 tracked keywords (lower is better).</CardDescription>
                </div>
                <Gauge className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={keywordTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis reversed domain={[0, 40]} tickCount={6} />
                  <Tooltip />
                  <Line type="monotone" dataKey="rank" dot={false} strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Device speed */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Site Speed by Device</CardTitle>
                  <CardDescription>Lighthouse performance score</CardDescription>
                </div>
                <Rocket className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deviceSpeed}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Speed breakdown + keywords */}
        <div className="grid gap-6 lg:grid-cols-3 mt-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Core Web Vitals</CardTitle>
              <CardDescription>Detailed speed & UX signals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {speedBreakdown.map((m, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1 text-sm">
                      <span>{m.label}</span>
                      <span className="font-medium">{m.score}/100</span>
                    </div>
                    <Progress value={m.score} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md lg:col-span-2">
            <CardHeader>
              <CardTitle>Top Keywords</CardTitle>
              <CardDescription>Positions, volume and recent movement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-muted-foreground">
                      <th className="py-2">Keyword</th>
                      <th className="py-2">Position</th>
                      <th className="py-2">Monthly Volume</th>
                      <th className="py-2">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topKeywords.map((k, idx) => (
                      <tr key={idx} className="border-b border-border/60">
                        <td className="py-3 font-medium">{k.keyword}</td>
                        <td className="py-3">#{k.position}</td>
                        <td className="py-3">{k.volume.toLocaleString()}</td>
                        <td className="py-3"><span className="inline-flex items-center gap-1 text-success"><TrendingUp className="h-3 w-3" />{k.change}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Competitor comparison */}
        <Card className="border-0 shadow-md mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Competitor Comparison</CardTitle>
                <CardDescription>How you stack up in your local market</CardDescription>
              </div>
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-muted-foreground">
                    <th className="py-2">Metric</th>
                    <th className="py-2">Demo Business</th>
                    <th className="py-2">Competitor A</th>
                    <th className="py-2">Competitor B</th>
                  </tr>
                </thead>
                <tbody>
                  {competitors.map((row, i) => (
                    <tr key={i} className="border-b border-border/60">
                      <td className="py-3 font-medium">{row.metric}</td>
                      <td className="py-3">{row.you}</td>
                      <td className="py-3">{row.compA}</td>
                      <td className="py-3">{row.compB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* CTA banner */}
        <div className="mt-12 rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-transparent to-primary/10 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold">Want this report for your business?</h3>
            <p className="text-muted-foreground">Run a full audit with GrowthSuite and get personalized recommendations in minutes.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link to="/pricing" className="inline-flex items-center">View Pricing <ExternalLink className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button className="bg-gradient-primary shadow-glow" asChild>
              <Link to="/signup" className="inline-flex items-center">Start Free Trial <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ShareIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 mr-2"><path d="M18 16a3 3 0 0 0-2.236 1.024l-6.27-3.135a3.02 3.02 0 0 0 0-1.778l6.27-3.135A3 3 0 1 0 15 6a2.99 2.99 0 0 0 .107.784l-6.27 3.135a3 3 0 1 0 0 4.162l6.27 3.135A3 3 0 1 0 18 16z"/></svg>;
}
