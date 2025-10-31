import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { toast } from "sonner";

const Applications = () => {
  const navigate = useNavigate();
  const [applications] = useState([
    {
      id: 1,
      title: "Junior Scale Teacher (Science)",
      organization: "Punjab Education Department",
      location: "Lahore, Punjab",
      posts: 450,
      lastDate: "2025-11-15",
      status: "Open",
      description: "Applications are invited for the post of Junior Scale Teacher (Science) in various districts of Punjab."
    },
    {
      id: 2,
      title: "Civil Judge / Judicial Magistrate",
      organization: "Punjab Public Service Commission",
      location: "All Punjab",
      posts: 50,
      lastDate: "2025-11-20",
      status: "Open",
      description: "PPSC invites applications for recruitment to the posts of Civil Judge/Judicial Magistrate in Punjab."
    },
    {
      id: 3,
      title: "Assistant Director (BS-17)",
      organization: "Federal Public Service Commission",
      location: "Islamabad",
      posts: 25,
      lastDate: "2025-11-10",
      status: "Open",
      description: "Applications are invited for the post of Assistant Director in various ministries."
    }
  ]);

  const handleApplyClick = async (appId: number) => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      toast.error("Please login to apply for this position");
      navigate("/auth");
    } else {
      navigate(`/apply/${appId}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-12 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Open Applications</h1>
            <p className="text-muted-foreground">
              Browse and apply for ongoing tests and examinations
            </p>
          </div>

          <div className="space-y-6">
            {applications.map((app) => (
              <Card key={app.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl">{app.title}</CardTitle>
                      <CardDescription className="text-base">
                        {app.organization}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-500 hover:bg-green-600">
                      {app.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{app.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-t border-b">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{app.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{app.posts} Posts</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Last Date: {app.lastDate}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      onClick={() => handleApplyClick(app.id)}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Apply Now
                    </Button>
                    <Button variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Applications;
