import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Search, Trophy } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PublicSearchResult() {
  const [rollNumber, setRollNumber] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!rollNumber.trim()) {
      toast.error("Please enter a roll number");
      return;
    }

    setIsSearching(true);
    
    // Simulate search - in real app, this would query the database
    setTimeout(() => {
      const mockResult = {
        rollNumber: rollNumber,
        candidateName: "John Doe",
        testName: "Civil Engineer Selection Test",
        testDate: "Mar 25, 2025",
        status: "Announced",
        score: 85,
        totalMarks: 100,
        percentage: 85,
        rank: 12,
        result: "Qualified",
      };
      
      setSearchResult(mockResult);
      setIsSearching(false);
      toast.success("Result found!");
    }, 1000);
  };

  const getResultBadge = (result: string) => {
    if (result === "Qualified") {
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-lg px-4 py-1">Qualified</Badge>;
    }
    return <Badge className="bg-red-100 text-red-700 hover:bg-red-100 text-lg px-4 py-1">Not Qualified</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">Search Result</h2>
            <p className="text-muted-foreground">Enter your roll number to view test results</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Find Your Result</CardTitle>
              <CardDescription>Enter your roll number assigned during application</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="rollNumber">Roll Number</Label>
                  <div className="flex gap-2">
                    <Input
                      id="rollNumber"
                      placeholder="e.g., CE2025-5678"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                    <Button onClick={handleSearch} disabled={isSearching}>
                      <Search className="h-4 w-4 mr-2" />
                      {isSearching ? "Searching..." : "Search"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {searchResult && (
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <Trophy className="h-6 w-6 text-primary" />
                      Test Result
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Result details for Roll Number: <span className="font-mono font-semibold">{searchResult.rollNumber}</span>
                    </CardDescription>
                  </div>
                  {getResultBadge(searchResult.result)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Candidate Name</p>
                      <p className="font-semibold text-lg">{searchResult.candidateName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Test Name</p>
                      <p className="font-semibold text-lg">{searchResult.testName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Test Date</p>
                      <p className="font-semibold">{searchResult.testDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                        {searchResult.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-6 bg-muted rounded-lg">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary">{searchResult.score}</p>
                      <p className="text-sm text-muted-foreground mt-1">Score Obtained</p>
                      <p className="text-xs text-muted-foreground">Out of {searchResult.totalMarks}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary">{searchResult.percentage}%</p>
                      <p className="text-sm text-muted-foreground mt-1">Percentage</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary">#{searchResult.rank}</p>
                      <p className="text-sm text-muted-foreground mt-1">Your Rank</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-900">
                      <strong>Note:</strong> If you have any queries regarding your result, 
                      please contact the support team within 7 days of result announcement.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
