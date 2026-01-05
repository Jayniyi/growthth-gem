import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Building2, Globe, ArrowRight } from "lucide-react";

export const ManageLocalListingsDemo = () => {
  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-white to-muted/50">
      <div className="container mx-auto px-4">
        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Manage Your Local Listings
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how businesses appear across local directories and maps. 
            This is a demo view — sign up to sync your own real data.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Google My Business */}
          <Card className="shadow-md hover:shadow-xl transition-all">
            <CardHeader className="flex items-center space-x-3">
              <Globe className="w-6 h-6 text-primary" />
              <CardTitle>Google My Business</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Optimized & Verified — last updated 2 days ago.
              </p>
              <Button variant="outline" className="w-full">
                View Listing
              </Button>
            </CardContent>
          </Card>

          {/* Local Citations */}
          <Card className="shadow-md hover:shadow-xl transition-all">
            <CardHeader className="flex items-center space-x-3">
              <Building2 className="w-6 h-6 text-primary" />
              <CardTitle>Local Citations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-4 text-muted-foreground">
                <li>✔ Yelp</li>
                <li>✔ Bing Places</li>
                <li>✔ Yellow Pages</li>
                <li className="opacity-60">✖ Foursquare</li>
              </ul>
              <Button variant="outline" className="w-full">
                Sync New Listings
              </Button>
            </CardContent>
          </Card>

          {/* Customer Reviews */}
          <Card className="shadow-md hover:shadow-xl transition-all">
            <CardHeader className="flex items-center space-x-3">
              <Star className="w-6 h-6 text-yellow-500" />
              <CardTitle>Customer Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-3xl font-bold">4.8/5</p>
                <p className="text-muted-foreground">234 reviews</p>
              </div>
              <Button variant="outline" className="w-full">
                Read Reviews
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Map Preview */}
        <div className="mt-16 text-center">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl">Map Presence</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-80 bg-muted rounded-lg flex items-center justify-center">
                <MapPin className="w-12 h-12 text-primary mr-2" />
                <p className="text-muted-foreground">Map preview demo</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button size="lg" className="bg-gradient-primary shadow-glow hover:opacity-90">
            Start Managing My Listings
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            Sign up for a free 14-day trial to see your real business listings.
          </p>
        </div>
      </div>
    </section>
  );
};
