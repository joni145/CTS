import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Bell, Megaphone, Briefcase } from "lucide-react";

const Updates = () => {
  const importantUpdates = [
    "All applicants are advised to keep visiting the CTS website for updates/test date/roll number slips to keep track of test dates and eligibility.",
    "Candidates should note that delivery of the SMS is the responsibility of the candidate's cellular network, not CTS.",
    "Please make sure you have not blocked Business/unwanted SMS through PTA Instruction by Reg to 3627.",
  ];

  const announcements = [
    {
      title: "New Test Schedule Released",
      date: "2 days ago",
      category: "Schedule"
    },
    {
      title: "Important Notice for Candidates",
      date: "5 days ago",
      category: "Notice"
    },
    {
      title: "Result Declaration Timeline",
      date: "1 week ago",
      category: "Results"
    }
  ];

  const projects = [
    {
      title: "Government of Pakistan Finance Division",
      status: "Ongoing",
      lastDate: "15 Nov 2024",
      testDate: "25 Nov 2024"
    },
    {
      title: "Ministry of National Health Services",
      status: "Closed",
      lastDate: "Closed",
      testDate: "Closed"
    },
    {
      title: "Federal Public Service Commission",
      status: "Upcoming",
      lastDate: "20 Dec 2024",
      testDate: "30 Dec 2024"
    }
  ];

  return (
    <section id="updates" className="py-16 bg-muted/30">
      <div className="container">
        <Tabs defaultValue="updates" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="updates" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Important Updates
            </TabsTrigger>
            <TabsTrigger value="announcements" className="flex items-center gap-2">
              <Megaphone className="h-4 w-4" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="projects" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Projects
            </TabsTrigger>
          </TabsList>

          <TabsContent value="updates">
            <Card>
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle>Important Updates</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {importantUpdates.map((update, index) => (
                  <div key={index} className="flex gap-3 p-4 rounded-lg bg-muted/50">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
                    <p className="text-foreground">{update}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="announcements">
            <Card>
              <CardHeader className="bg-accent text-accent-foreground">
                <CardTitle>Latest Announcements</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {announcements.map((announcement, index) => (
                  <div key={index} className="flex items-start justify-between p-4 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{announcement.title}</h3>
                      <p className="text-sm text-muted-foreground">{announcement.date}</p>
                    </div>
                    <Badge variant="secondary">{announcement.category}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card>
              <CardHeader className="bg-secondary text-secondary-foreground">
                <CardTitle>On-going & Previous Projects</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {projects.map((project, index) => (
                  <div key={index} className="p-5 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-foreground">{project.title}</h3>
                      <Badge 
                        variant={project.status === "Ongoing" ? "default" : project.status === "Closed" ? "secondary" : "outline"}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Last Date:</span>
                        <span className="ml-2 font-medium text-foreground">{project.lastDate}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Test Date:</span>
                        <span className="ml-2 font-medium text-foreground">{project.testDate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Updates;
