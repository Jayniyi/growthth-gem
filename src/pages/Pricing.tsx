import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";
import { Header } from "@/components/Header"; // Adjust path as needed
import { Footer } from "@/components/Footer"; // Adjust path as needed

export const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 bg-gradient-hero">
        <h1 className="text-5xl font-bold text-center text-[#1E293B] mb-4 drop-shadow-md">
          Simple Pricing for Every Business
        </h1>
        <p className="text-xl text-[#4A5568] text-center mb-16">
          Choose the plan that fits your growth journey with our all-in-one digital marketing solution.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Basic Plan */}
          <Card className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-[#6B46C1] to-[#A78BFA] rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#1E293B]">Basic</CardTitle>
              <CardDescription className="text-[#4A5568] mt-2">
                Perfect for startups getting online.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-[#1E293B] mb-4">$19/month</div>
              <ul className="space-y-2 text-[#4A5568]">
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Basic SEO Audit
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  1 Website Page
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  5 Flyer Designs
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Map Listing Setup
                </li>
                <li className="flex items-center text-gray-400 line-through">
                  <Zap className="w-4 h-4 mr-2 text-gray-400" />
                  Social Ads
                </li>
                <li className="flex items-center text-gray-400 line-through">
                  <Zap className="w-4 h-4 mr-2 text-gray-400" />
                  Analytics
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-[#6B46C1] to-[#A78BFA] hover:opacity-90 transition-opacity shadow-md rounded-lg text-white">
                Get Started
              </Button>
            </CardFooter>
          </Card>

          {/* Pro Plan */}
          <Card className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-[#6B46C1]">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-[#6B46C1] to-[#A78BFA] rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#1E293B]">Pro</CardTitle>
              <CardDescription className="text-[#4A5568] mt-2">
                Ideal for growing businesses.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-[#1E293B] mb-4">$49/month</div>
              <ul className="space-y-2 text-[#4A5568]">
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Advanced SEO Audit
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  10 Website Pages
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  15 Flyer Designs
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Map Listing Management
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Social Ads Creation
                </li>
                <li className="flex items-center text-gray-400 line-through">
                  <Zap className="w-4 h-4 mr-2 text-gray-400" />
                  Analytics
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-[#6B46C1] to-[#A78BFA] hover:opacity-90 transition-opacity shadow-md rounded-lg text-white">
                Get Started
              </Button>
            </CardFooter>
          </Card>

          {/* Enterprise Plan */}
          <Card className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-[#6B46C1] to-[#A78BFA] rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#1E293B]">Enterprise</CardTitle>
              <CardDescription className="text-[#4A5568] mt-2">
                For businesses scaling fast.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-[#1E293B] mb-4">$99/month</div>
              <ul className="space-y-2 text-[#4A5568]">
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Full SEO Suite
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Unlimited Website Pages
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Unlimited Flyer Designs
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Map Presence Optimization
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Social Ads Management
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-[#6B46C1]" />
                  Analytics Dashboard
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-[#6B46C1] to-[#A78BFA] hover:opacity-90 transition-opacity shadow-md rounded-lg text-white">
                Contact Sales
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="text-center mt-16">
          <Button className="bg-gradient-to-r from-[#6B46C1] to-[#A78BFA] hover:opacity-90 transition-opacity shadow-lg text-lg px-8 py-6 rounded-xl text-white">
            Start Free Trial <Zap className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};