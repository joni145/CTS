import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PublicResults() {
  const [selectedResult, setSelectedResult] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const results = [
    {
      id: 1,
      testName: "Civil Engineer Selection Test",
      rollNumber: "CE2025-5678",
      date: "Mar 25, 2025",
      status: "Announced",
      score: 85,
      totalMarks: 100,
      percentage: 85,
      rank: 12,
      result: "Qualified",
    },
    {
      id: 2,
      testName: "Administrative Officer Test 2025",
      rollNumber: "AO2025-3456",
      date: "Apr 15, 2025",
      status: "Pending",
      score: null,
      totalMarks: 100,
      percentage: null,
      rank: null,
      result: null,
    },
    {
      id: 3,
      testName: "IT Specialist Recruitment",
      rollNumber: "IT2025-7890",
      date: "Dec 20, 2024",
      status: "Announced",
      score: 62,
      totalMarks: 100,
      percentage: 62,
      rank: 145,
      result: "Not Qualified",
    },
  ];

  const handleViewResult = (result: any) => {
    setSelectedResult(result);
    setIsDialogOpen(true);
  };

  const getResultBadge = (result: string | null, status: string) => {
    if (status === "Pending") {
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Pending</Badge>;
    }
    if (result === "Qualified") {
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Qualified</Badge>;
    }
    return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Not Qualified</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Test Results</h2>
            <p className="text-muted-foreground">View test scores and performance</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Results History</CardTitle>
              <CardDescription>All test results and scores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll Number</TableHead>
                      <TableHead>Test Name</TableHead>
                      <TableHead>Test Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Result</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((result) => (
                      <TableRow key={result.id}>
                        <TableCell className="font-mono text-sm">{result.rollNumber}</TableCell>
                        <TableCell className="font-medium">{result.testName}</TableCell>
                        <TableCell>{result.date}</TableCell>
                        <TableCell>
                          {result.status === "Announced" ? (
                            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                              Announced
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {getResultBadge(result.result, result.status)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewResult(result)}
                            disabled={result.status === "Pending"}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Result Detail Dialog */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Test Result Details
                </DialogTitle>
                <DialogDescription>
                  Detailed scorecard for your test
                </DialogDescription>
              </DialogHeader>
              {selectedResult && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Test Name</p>
                      <p className="font-semibold">{selectedResult.testName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Roll Number</p>
                      <p className="font-semibold font-mono">{selectedResult.rollNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Test Date</p>
                      <p className="font-semibold">{selectedResult.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Result</p>
                      <div className="mt-1">
                        {getResultBadge(selectedResult.result, selectedResult.status)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-primary">{selectedResult.score}</p>
                      <p className="text-sm text-muted-foreground">Score Obtained</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-primary">{selectedResult.percentage}%</p>
                      <p className="text-sm text-muted-foreground">Percentage</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-primary">#{selectedResult.rank}</p>
                      <p className="text-sm text-muted-foreground">Your Rank</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-900">
                      <strong>Note:</strong> If you have any queries regarding your result, 
                      please contact the support team within 7 days of result announcement.
                    </p>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </main>
      <Footer />
    </div>
  );
}
