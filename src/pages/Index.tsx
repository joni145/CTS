import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickActions from "@/components/QuickActions";
import Updates from "@/components/Updates";
import Statistics from "@/components/Statistics";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <QuickActions />
      <Updates />
      <Statistics />
      <Footer />
    </div>
  );
};

export default Index;
