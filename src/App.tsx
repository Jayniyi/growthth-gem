import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SEOTool from "./pages/SEOTool";
import About from "./pages/About";
import { Privacy } from "./pages/Privacy";
import Helpcenter from "./pages/Helpcenter";
import NotFound from "./pages/NotFound";
import { Services } from "./pages/Service";
import { Pricing } from "./pages/Pricing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Terms from "./pages/Terms";
import SeoReportDemo from "./pages/ReportDemoPage";
import { ManageLocalListingsDemo } from "./pages/ManageLocal";
import { ContactPage } from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <SonnerToaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/seo-tool" element={<SEOTool />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/seo-report-demo" element={<SeoReportDemo />} />
          <Route path="/manage" element={<ManageLocalListingsDemo />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/help" element={<Helpcenter />} />
          <Route path="/contact" element={<ContactPage />} />
           <Route path="/dashboard" element={<Dashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
