import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function SearchResult() {
  const [rollNumber, setRollNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [test, setTest] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!rollNumber.trim()) {
      toast.error("Please enter a roll number");
      return;
    }

    setLoading(true);
    setResult(null);
    setTest(null);
    setProfile(null);

    try {
      const { data: applicationData, error: appError } = await supabase
        .from("applications")
        .select("*")
        .eq("roll_number", rollNumber.trim())
        .single();

      if (appError) {
        toast.error("No result found for this roll number");
        return;
      }

      if (applicationData.result_status === "pending") {
        toast.info("Result for this roll number is not yet announced");
        setResult(applicationData);
        return;
      }

      const { data: testData } = await supabase
        .from("tests")
        .select("*")
        .eq("id", applicationData.test_id)
        .single();

      const { data: profileData } = await supabase
        .from("profiles")
        .select("full_name, father_name")
        .eq("id", applicationData.user_id)
        .single();

      setResult(applicationData);
      setTest(testData);
      setProfile(profileData);
    } catch (error: any) {
      toast.error(error.message || "Failed to search result");
    } finally {
      setLoading(false);
    }
  };

  const getResultBadge = () => {
    if (!result) return null;
    
    if (result.result_status === "pending") {
      return <Badge variant="secondary" className="text-lg px-4 py-2">Result Pending</Badge>;
    }
    
    if (result.result === "qualified") {
      return <Badge className="bg-green-500 text-lg px-4 py-2">Qualified</Badge>;
    }
    
    return <Badge variant="destructive" className="text-lg px-4 py-2">Not Qualified</Badge>;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Search Result</h1>
        <p className="text-muted-foreground">Enter your roll number to check test results</p>
      </div>

      {/* Search Card */}
      <Card>
        <CardHeader>
          <CardTitle>Find Your Result</CardTitle>
          <CardDescription>Enter your roll number as shown on your roll number slip</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Enter Roll Number (e.g., CTS2025123456)"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" disabled={loading}>
              <Search className="mr-2 h-4 w-4" />
              {loading ? "Searching..." : "Search"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Result Card */}
      {result && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Test Result</CardTitle>
              {getResultBadge()}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Candidate Info */}
            <div>
              <h3 className="font-semibold mb-3">Candidate Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Roll Number</p>
                  <p className="font-medium">{result.roll_number}</p>
                </div>
                {profile && (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground">Candidate Name</p>
                      <p className="font-medium">{profile.full_name}</p>
                    </div>
                    {profile.father_name && (
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Name</p>
                        <p className="font-medium">{profile.father_name}</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Test Info */}
            {test && (
              <div>
                <h3 className="font-semibold mb-3">Test Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Test Name</p>
                    <p className="font-medium">{test.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Department</p>
                    <p className="font-medium">{test.department}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Result Details */}
            {result.result_status === "announced" && result.obtained_marks !== null && (
              <div>
                <h3 className="font-semibold mb-3">Score Details</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">Obtained</p>
                    <p className="text-2xl font-bold text-primary">{result.obtained_marks}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">Total</p>
                    <p className="text-2xl font-bold">{result.total_marks}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">Percentage</p>
                    <p className="text-2xl font-bold text-primary">{result.percentage}%</p>
                  </div>
                  {result.rank && (
                    <div className="bg-muted/50 p-4 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-1">Rank</p>
                      <p className="text-2xl font-bold text-primary">{result.rank}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {result.result_status === "announced" && (
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => window.print()}>
                  <FileText className="mr-2 h-4 w-4" />
                  Print Result
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Information Card */}
      <Card>
        <CardHeader>
          <CardTitle>Important Information</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Results are announced as per the test schedule</li>
            <li>• If your result shows "Pending", please check back later</li>
            <li>• Qualified candidates will be notified via email and SMS</li>
            <li>• For queries, contact CTS helpline: 051-XXXXXXX</li>
            <li>• Keep your roll number slip safe for future reference</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
