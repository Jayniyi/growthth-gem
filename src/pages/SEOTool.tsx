import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  AlertCircle, 
  CheckCircle, 
  TrendingUp, 
  Eye,
  Clock,
  Smartphone,
  Globe,
  BarChart3
} from "lucide-react";

export default function SEOTool() {
  const [url, setUrl] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async () => {
    if (!url) return;
    
    setAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setResults({
        score: 78,
        issues: [
          { type: "error", title: "Missing meta description", description: "Your homepage is missing a meta description" },
          { type: "warning", title: "Slow loading speed", description: "Page loads in 4.2s, should be under 3s" },
          { type: "success", title: "Mobile friendly", description: "Your site is optimized for mobile devices" },
          { type: "success", title: "SSL certificate", description: "Your site has a valid SSL certificate" }
        ],
        keywords: ["business growth", "digital marketing", "SEO tools", "website optimization"],
        competitors: ["competitor1.com", "competitor2.com", "competitor3.com"]
      });
      setAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              SEO Analysis
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Tool
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get a comprehensive SEO audit of your website with actionable insights 
              to improve your search engine rankings and organic traffic.
            </p>
          </div>

          {/* URL Input Section */}
          <Card className="max-w-2xl mx-auto mb-12 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="w-5 h-5 text-primary" />
                <span>Analyze Your Website</span>
              </CardTitle>
              <CardDescription>
                Enter your website URL to get a detailed SEO analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-4">
                <Input
                  placeholder="https://yourbusiness.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  onClick={handleAnalyze}
                  disabled={analyzing || !url}
                  className="bg-gradient-primary hover:opacity-90"
                >
                  {analyzing ? "Analyzing..." : "Analyze"}
                </Button>
              </div>
              {analyzing && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Analyzing your website...</span>
                    <span>30%</span>
                  </div>
                  <Progress value={30} />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          {results && (
            <div className="space-y-8">
              {/* Overall Score */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      <span>SEO Score</span>
                    </span>
                    <Badge variant="secondary" className="text-2xl px-4 py-2">
                      {results.score}/100
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Your overall SEO performance score
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={results.score} className="h-3" />
                  <div className="grid md:grid-cols-4 gap-6 mt-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Eye className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-semibold">Visibility</h3>
                      <p className="text-2xl font-bold text-primary">Good</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-8 h-8 text-success" />
                      </div>
                      <h3 className="font-semibold">Speed</h3>
                      <p className="text-2xl font-bold text-warning">Fair</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Smartphone className="w-8 h-8 text-success" />
                      </div>
                      <h3 className="font-semibold">Mobile</h3>
                      <p className="text-2xl font-bold text-success">Great</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Globe className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-semibold">Technical</h3>
                      <p className="text-2xl font-bold text-primary">Good</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Issues & Recommendations */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-warning" />
                    <span>Issues & Recommendations</span>
                  </CardTitle>
                  <CardDescription>
                    Priority issues found during the analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {results.issues.map((issue, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-accent rounded-lg">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          issue.type === 'error' ? 'bg-destructive/10' :
                          issue.type === 'warning' ? 'bg-warning/10' : 'bg-success/10'
                        }`}>
                          {issue.type === 'success' ? (
                            <CheckCircle className={`w-5 h-5 text-success`} />
                          ) : (
                            <AlertCircle className={`w-5 h-5 ${
                              issue.type === 'error' ? 'text-destructive' : 'text-warning'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{issue.title}</h4>
                          <p className="text-sm text-muted-foreground">{issue.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Keywords */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span>Target Keywords</span>
                  </CardTitle>
                  <CardDescription>
                    Recommended keywords for your business
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {results.keywords.map((keyword, index) => (
                      <Badge key={index} variant="secondary">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow">
                  Get Detailed SEO Report
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}