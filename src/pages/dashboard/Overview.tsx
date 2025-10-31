import { useOutletContext } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, CheckCircle, Trophy, TrendingUp } from "lucide-react";

export default function Overview() {
  const { profile } = useOutletContext<any>();

  const stats = [
    {
      title: "Tests Applied",
      value: "5",
      icon: FileText,
      description: "Total applications",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pending Applications",
      value: "2",
      icon: Clock,
      description: "Under review",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Upcoming Tests",
      value: "3",
      icon: TrendingUp,
      description: "Scheduled soon",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Results Published",
      value: "1",
      icon: Trophy,
      description: "Available to view",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-white shadow-md">
        <h2 className="text-2xl font-bold mb-2">
          Welcome, {profile?.full_name || "Candidate"}!
        </h2>
        <p className="text-white/90">
          Manage your test applications, view results, and track your progress.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <CardDescription className="mt-1">{stat.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Your latest test applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Medical Officer Test 2025", date: "Jan 15, 2025", status: "Pending" },
                { name: "Engineer Recruitment", date: "Jan 10, 2025", status: "Approved" },
                { name: "Teacher Selection Test", date: "Jan 5, 2025", status: "Under Review" },
              ].map((app, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium text-sm">{app.name}</p>
                    <p className="text-xs text-muted-foreground">{app.date}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    app.status === "Approved" ? "bg-green-100 text-green-700" :
                    app.status === "Pending" ? "bg-amber-100 text-amber-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <a 
                href="/dashboard/apply" 
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Apply for New Test</p>
                  <p className="text-xs text-muted-foreground">Browse available tests</p>
                </div>
              </a>
              <a 
                href="/dashboard/slips" 
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <CheckCircle className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Download Roll Number Slip</p>
                  <p className="text-xs text-muted-foreground">Get your admit card</p>
                </div>
              </a>
              <a 
                href="/dashboard/results" 
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <Trophy className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">View Results</p>
                  <p className="text-xs text-muted-foreground">Check published results</p>
                </div>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
