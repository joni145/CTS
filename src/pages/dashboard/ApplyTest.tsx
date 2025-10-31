"use client";
import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Search, Calendar, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function ApplyTest() {
  const navigate = useNavigate();
  const { user, profile }: any = useOutletContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [tests, setTests] = useState<any[]>([]);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [applicationType, setApplicationType] = useState<"online" | "offline">(
    "online"
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const { data, error } = await supabase
        .from("tests")
        .select("*")
        .eq("status", "active")
        .order("last_date", { ascending: true });

      if (error) throw error;
      setTests(data || []);
    } catch (error: any) {
      toast.error(error.message || "Failed to load tests");
    }
  };

  const filteredTests = tests.filter(
    (test) =>
      test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApply = (test: any) => {
    if (!profile?.profile_completed) {
      toast.error("Please complete your profile first");
      navigate("/dashboard/profile");
      return;
    }
    setSelectedTest(test);
    setDialogOpen(true);
  };

  const handleConfirmApply = async () => {
    if (!selectedTest || !user) return;
    setLoading(true);

    try {
      if (applicationType === "offline") {
        // 👇 Download the offline form directly
        const fileUrl = "/forms/CTS_Application_Form.pdf";
        const link = document.createElement("a");
        link.href = fileUrl;
        link.download = "CTS_Application_Form.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.success("Offline form downloaded successfully!");
        setDialogOpen(false);
        setLoading(false);
        return;
      }

      // 🔹 Online form submission
      const { data: rollNumberData } = await supabase.rpc(
        "generate_roll_number"
      );
      const { data: challanData } = await supabase.rpc(
        "generate_challan_number"
      );

      const { data: newApplication, error } = await supabase
        .from("applications")
        .insert({
          user_id: user.id,
          test_id: selectedTest.id,
          application_type: applicationType,
          roll_number: rollNumberData,
          challan_number: challanData,
          payment_status: "pending",
          application_status: "submitted",
        })
        .select()
        .single();

      if (error) throw error;

      toast.success("Application submitted successfully!");
      setDialogOpen(false);
      navigate(`/dashboard/challan?id=${newApplication.id}`);
    } catch (error: any) {
      toast.error(error.message || "Failed to submit application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Apply for Test</h1>
        <p className="text-muted-foreground">
          Browse and apply for available recruitment tests
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by test name, department, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredTests.map((test) => (
          <Card key={test.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl">{test.title}</CardTitle>
                  <CardDescription>{test.department}</CardDescription>
                </div>
                <Badge>{test.category}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="mr-2 h-4 w-4" />
                  Total Posts: {test.total_posts}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  Last Date: {new Date(test.last_date).toLocaleDateString()}
                </div>
                <div className="flex items-center text-sm font-medium">
                  Fee: Rs. {test.application_fee}
                </div>
              </div>

              {test.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {test.description}
                </p>
              )}

              <Button onClick={() => handleApply(test)} className="w-full">
                Apply Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply for Test</DialogTitle>
            <DialogDescription>
              Choose your application method for {selectedTest?.title}
            </DialogDescription>
          </DialogHeader>

          <RadioGroup
            value={applicationType}
            onValueChange={(value: any) => setApplicationType(value)}
          >
            <div className="flex items-center space-x-2 border p-4 rounded-lg">
              <RadioGroupItem value="online" id="online" />
              <Label htmlFor="online" className="flex-1">
                <p className="font-medium">Online Application</p>
                <p className="text-sm text-muted-foreground">
                  Apply online and generate fee challan
                </p>
              </Label>
            </div>

            <div className="flex items-center space-x-2 border p-4 rounded-lg">
              <RadioGroupItem value="offline" id="offline" />
              <Label htmlFor="offline" className="flex-1">
                <p className="font-medium">Offline Application</p>
                <p className="text-sm text-muted-foreground">
                  Download application form and fee challan
                </p>
              </Label>
            </div>
          </RadioGroup>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmApply} disabled={loading}>
              {loading
                ? "Processing..."
                : applicationType === "offline"
                ? "Download Forms"
                : "Confirm & Submit"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
