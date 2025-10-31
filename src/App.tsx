import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Applications from "./pages/Applications";
import OfflineChallan from "./pages/offlineChallan";
import ApplicationForm from "./pages/ApplicationForm";
import Auth from "./pages/Auth";
import { DashboardLayout } from "./components/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import ApplyTest from "./pages/dashboard/ApplyTest";
import MyApplications from "./pages/dashboard/MyApplications";
import RollNumberSlips from "./pages/dashboard/RollNumberSlips";
import Results from "./pages/dashboard/Results";
import Profile from "./pages/dashboard/Profile";
import Support from "./pages/dashboard/Support";
import Challan from "./pages/dashboard/Challan";
import SearchResult from "./pages/dashboard/SearchResult";
import PublicRollNumberSlips from "./pages/PublicRollNumberSlips";
import PublicResults from "./pages/PublicResults";
import PublicSearchResult from "./pages/PublicSearchResult";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="apply" element={<ApplyTest />} />
            <Route path="applications" element={<MyApplications />} />
            <Route path="slips" element={<RollNumberSlips />} />
            <Route path="results" element={<Results />} />
            <Route path="search-result" element={<SearchResult />} />
            <Route path="challan" element={<Challan />} />
            <Route path="profile" element={<Profile />} />
            <Route path="support" element={<Support />} />
          </Route>
          <Route path="/applications" element={<Applications />} />
          <Route path="/apply/:id" element={<ApplicationForm />} />
          <Route path="/offlineChallan" element={<OfflineChallan />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/slips" element={<PublicRollNumberSlips />} />
          <Route path="/results" element={<PublicResults />} />
          <Route path="/search-result" element={<PublicSearchResult />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
