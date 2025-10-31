import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";

export default function RollNumberSlips() {
  const approvedTests = [
    {
      id: 1,
      testName: "Civil Engineer Selection Test",
      rollNumber: "CE2025-5678",
      date: "Mar 25, 2025",
      time: "10:00 AM - 1:00 PM",
      venue: "City Convention Center, Hall A",
      seatNo: "A-45",
    },
    {
      id: 2,
      testName: "Administrative Officer Test 2025",
      rollNumber: "AO2025-3456",
      date: "Apr 15, 2025",
      time: "9:00 AM - 12:00 PM",
      venue: "National Testing Center, Room 301",
      seatNo: "B-78",
    },
  ];

  const handleDownload = (testName: string) => {
    toast.success(`Downloading roll number slip for ${testName}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Roll Number Slips</h2>
        <p className="text-muted-foreground">Download your admit cards for approved tests</p>
      </div>

      {approvedTests.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No roll number slips available yet.</p>
            <p className="text-sm text-muted-foreground mt-2">
              Your admit cards will appear here once your applications are approved.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {approvedTests.map((test) => (
            <Card key={test.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2">{test.testName}</CardTitle>
                    <CardDescription className="font-mono text-sm">
                      Roll Number: {test.rollNumber}
                    </CardDescription>
                  </div>
                  <Button onClick={() => handleDownload(test.testName)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Slip
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Test Date</p>
                      <p className="text-sm text-muted-foreground">{test.date}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Test Time</p>
                      <p className="text-sm text-muted-foreground">{test.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Venue</p>
                      <p className="text-sm text-muted-foreground">{test.venue}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 flex items-center justify-center text-primary font-bold mt-0.5">
                      #
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Seat Number</p>
                      <p className="text-sm text-muted-foreground">{test.seatNo}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Important:</strong> Please bring a printed copy of your roll number slip 
                    and a valid photo ID on the test day. Arrive at least 30 minutes before the scheduled time.
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
