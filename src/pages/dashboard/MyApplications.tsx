import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function MyApplications() {
  const applications = [
    {
      id: 1,
      testName: "Medical Officer Recruitment Test 2025",
      submissionDate: "Jan 15, 2025",
      status: "Pending",
      applicationNo: "MO2025-1234",
    },
    {
      id: 2,
      testName: "Civil Engineer Selection Test",
      submissionDate: "Jan 10, 2025",
      status: "Approved",
      applicationNo: "CE2025-5678",
    },
    {
      id: 3,
      testName: "Secondary School Teacher Test",
      submissionDate: "Jan 5, 2025",
      status: "Under Review",
      applicationNo: "SST2025-9012",
    },
    {
      id: 4,
      testName: "Administrative Officer Test 2025",
      submissionDate: "Dec 28, 2024",
      status: "Approved",
      applicationNo: "AO2025-3456",
    },
    {
      id: 5,
      testName: "IT Specialist Recruitment",
      submissionDate: "Dec 20, 2024",
      status: "Rejected",
      applicationNo: "IT2025-7890",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700 hover:bg-green-100";
      case "Pending":
        return "bg-amber-100 text-amber-700 hover:bg-amber-100";
      case "Under Review":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100";
      case "Rejected":
        return "bg-red-100 text-red-700 hover:bg-red-100";
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">My Applications</h2>
        <p className="text-muted-foreground">View and manage all your test applications</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application History</CardTitle>
          <CardDescription>All your submitted test applications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application No.</TableHead>
                  <TableHead>Test Name</TableHead>
                  <TableHead>Submission Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-mono text-sm">{app.applicationNo}</TableCell>
                    <TableCell className="font-medium">{app.testName}</TableCell>
                    <TableCell>{app.submissionDate}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(app.status)}>
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
