import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Download, Printer, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function Challan() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const applicationId = searchParams.get("id");
  
  const [application, setApplication] = useState<any>(null);
  const [test, setTest] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChallanDetails();
  }, [applicationId]);

  const fetchChallanDetails = async () => {
    if (!applicationId) {
      toast.error("Invalid challan link");
      navigate("/dashboard/applications");
      return;
    }

    try {
      const { data: appData, error: appError } = await supabase
        .from("applications")
        .select("*")
        .eq("id", applicationId)
        .single();

      if (appError) throw appError;

      const { data: testData, error: testError } = await supabase
        .from("tests")
        .select("*")
        .eq("id", appData.test_id)
        .single();

      if (testError) throw testError;

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", appData.user_id)
        .single();

      if (profileError) throw profileError;

      setApplication(appData);
      setTest(testData);
      setProfile(profileData);
    } catch (error: any) {
      toast.error(error.message || "Failed to load challan");
      navigate("/dashboard/applications");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast.info("Downloading challan...");
    // In a real app, this would generate a PDF
    handlePrint();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading challan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Action Buttons - Hidden when printing */}
      <div className="print:hidden flex justify-between items-center">
        <Button variant="outline" onClick={() => navigate("/dashboard/applications")}>
          Back to Applications
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      {/* Success Message */}
      <Card className="print:hidden border-green-500 bg-green-50 dark:bg-green-950/20">
        <CardContent className="pt-6 flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-green-600" />
          <div>
            <h3 className="font-semibold text-green-800 dark:text-green-200">
              Application Submitted Successfully!
            </h3>
            <p className="text-sm text-green-700 dark:text-green-300">
              Please download and pay your fee challan at any designated bank.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Challan Document */}
      <Card className="print:shadow-none">
        <CardHeader className="border-b-2 border-primary bg-primary/5">
          <div className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold">CENTRAL TESTING SERVICE (CTS)</CardTitle>
            <p className="text-sm text-muted-foreground">Fee Payment Challan</p>
          </div>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          {/* Challan Header */}
          <div className="grid grid-cols-2 gap-4 pb-4 border-b">
            <div>
              <p className="text-sm text-muted-foreground">Challan Number</p>
              <p className="font-bold text-lg">{application.challan_number}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Issue Date</p>
              <p className="font-medium">
                {new Date(application.submitted_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Candidate Information */}
          <div>
            <h3 className="font-semibold mb-3 text-lg">Candidate Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Candidate Name</p>
                <p className="font-medium">{profile.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Father's Name</p>
                <p className="font-medium">{profile.father_name || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">CNIC</p>
                <p className="font-medium">{profile.cnic}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{profile.phone}</p>
              </div>
            </div>
          </div>

          {/* Test Information */}
          <div>
            <h3 className="font-semibold mb-3 text-lg">Test Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Test Name</p>
                <p className="font-medium">{test.title}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-medium">{test.department}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium">{test.category}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Date</p>
                <p className="font-medium">{new Date(test.last_date).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Fee Details */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Test Fee</span>
              <span className="font-bold text-lg">Rs. {test.application_fee}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <span>Bank Charges</span>
              <span>Included</span>
            </div>
            <div className="border-t mt-2 pt-2 flex justify-between items-center">
              <span className="font-bold">Total Amount Payable</span>
              <span className="font-bold text-xl text-primary">Rs. {test.application_fee}</span>
            </div>
          </div>

          {/* Payment Instructions */}
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Payment Instructions</h3>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Pay at any branch of the designated banks</li>
              <li>• Payment must be made before the last date</li>
              <li>• Keep the bank receipt for your records</li>
              <li>• Payment verification may take 24-48 hours</li>
            </ul>
          </div>

          {/* Bank Copy Section */}
          <div className="border-t-2 border-dashed pt-4 mt-6 print:mt-12">
            <p className="text-xs text-center text-muted-foreground mb-4">
              BANK COPY - To be retained by the bank
            </p>
            <div className="grid grid-cols-3 gap-4 text-xs">
              <div>
                <p className="font-semibold">Challan No:</p>
                <p>{application.challan_number}</p>
              </div>
              <div>
                <p className="font-semibold">Amount:</p>
                <p>Rs. {test.application_fee}</p>
              </div>
              <div>
                <p className="font-semibold">Test:</p>
                <p>{test.title}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-muted-foreground border-t pt-4">
            <p>This is a computer-generated challan and does not require a signature.</p>
            <p className="mt-1">For queries, contact: support@cts.gov.pk | Helpline: 051-XXXXXXX</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
