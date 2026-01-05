import { Button } from "@/components/ui/button";
import { Link as RouterLink } from "react-router-dom"; // Renamed to avoid conflict
import { Zap } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <RouterLink to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              GrowthSuite
            </span>
          </RouterLink>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <RouterLink
              to="/"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </RouterLink>
            <RouterLink
              to="/about"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </RouterLink>
            <RouterLink
              to="/services"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Services
            </RouterLink>
            <RouterLink
              to="/pricing"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </RouterLink>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <RouterLink to="/signup">
              <Button variant="ghost">Sign Up</Button>
            </RouterLink>
            <RouterLink to="/login">
              <Button className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                Login
              </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </header>
  );
};
