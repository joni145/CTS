import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const ApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("personal");
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    cnic: "",
    dob: "",
    gender: "",
    religion: "",
    email: "",
    phone: "",
    address: "",
    domicile: "",
    nationality: "Pakistani",
    matric: { board: "", year: "", marks: "" },
    inter: { board: "", year: "", marks: "" },
    bachelor: { university: "", degree: "", year: "", cgpa: "" },
    master: { university: "", degree: "", year: "", cgpa: "" },
    experience: [{ organization: "", designation: "", from: "", to: "", responsibilities: "" }],
  });

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
      } else {
        setLoading(false);
      }
    };
    checkAuth();
  }, [navigate]);

  const updateFormData = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object' && !Array.isArray(prev[section])
        ? { ...prev[section], [field]: value }
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted",
      description: "Your application has been submitted successfully.",
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {loading ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">Loading...</div>
        </div>
      ) : (
        <>
          <Header />
      
      <main className="container py-12 mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Application Form</h1>
            <p className="text-muted-foreground">
              Complete all sections to submit your application
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="review">Review</TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input id="fullName" required placeholder="Enter your full name" value={formData.fullName} onChange={(e) => updateFormData("fullName", "", e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fatherName">Father's Name *</Label>
                        <Input id="fatherName" required placeholder="Enter father's name" value={formData.fatherName} onChange={(e) => updateFormData("fatherName", "", e.target.value)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cnic">CNIC Number *</Label>
                        <Input id="cnic" required placeholder="XXXXX-XXXXXXX-X" value={formData.cnic} onChange={(e) => updateFormData("cnic", "", e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth *</Label>
                        <Input id="dob" type="date" required value={formData.dob} onChange={(e) => updateFormData("dob", "", e.target.value)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select required value={formData.gender} onValueChange={(value) => updateFormData("gender", "", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="religion">Religion *</Label>
                        <Input id="religion" required placeholder="Enter your religion" value={formData.religion} onChange={(e) => updateFormData("religion", "", e.target.value)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" type="email" required placeholder="your@email.com" value={formData.email} onChange={(e) => updateFormData("email", "", e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" type="tel" required placeholder="03XX-XXXXXXX" value={formData.phone} onChange={(e) => updateFormData("phone", "", e.target.value)} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Permanent Address *</Label>
                      <Textarea id="address" required placeholder="Enter your complete address" value={formData.address} onChange={(e) => updateFormData("address", "", e.target.value)} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="domicile">Domicile District *</Label>
                        <Input id="domicile" required placeholder="Enter domicile district" value={formData.domicile} onChange={(e) => updateFormData("domicile", "", e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="nationality">Nationality *</Label>
                        <Input id="nationality" required placeholder="Pakistani" value={formData.nationality} onChange={(e) => updateFormData("nationality", "", e.target.value)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="education" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Educational Qualifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4 p-4 border rounded-lg">
                      <h3 className="font-semibold">Matriculation / O-Level</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>Board / Institution</Label>
                          <Input placeholder="Board name" />
                        </div>
                        <div className="space-y-2">
                          <Label>Year of Passing</Label>
                          <Input type="number" placeholder="2015" />
                        </div>
                        <div className="space-y-2">
                          <Label>Marks / Grade</Label>
                          <Input placeholder="A+ or 950/1100" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 p-4 border rounded-lg">
                      <h3 className="font-semibold">Intermediate / A-Level</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>Board / Institution</Label>
                          <Input placeholder="Board name" />
                        </div>
                        <div className="space-y-2">
                          <Label>Year of Passing</Label>
                          <Input type="number" placeholder="2017" />
                        </div>
                        <div className="space-y-2">
                          <Label>Marks / Grade</Label>
                          <Input placeholder="A+ or 850/1100" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 p-4 border rounded-lg">
                      <h3 className="font-semibold">Bachelor's Degree</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>University / Institution</Label>
                          <Input placeholder="University name" />
                        </div>
                        <div className="space-y-2">
                          <Label>Degree Title</Label>
                          <Input placeholder="BSc Computer Science" />
                        </div>
                        <div className="space-y-2">
                          <Label>Year of Passing</Label>
                          <Input type="number" placeholder="2021" />
                        </div>
                        <div className="space-y-2">
                          <Label>CGPA / Division</Label>
                          <Input placeholder="3.5/4.0" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 p-4 border rounded-lg">
                      <h3 className="font-semibold">Master's Degree (if applicable)</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>University / Institution</Label>
                          <Input placeholder="University name" />
                        </div>
                        <div className="space-y-2">
                          <Label>Degree Title</Label>
                          <Input placeholder="MSc Computer Science" />
                        </div>
                        <div className="space-y-2">
                          <Label>Year of Passing</Label>
                          <Input type="number" placeholder="2023" />
                        </div>
                        <div className="space-y-2">
                          <Label>CGPA / Division</Label>
                          <Input placeholder="3.8/4.0" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="experience" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Work Experience</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4 p-4 border rounded-lg">
                      <h3 className="font-semibold">Experience 1</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Organization Name</Label>
                          <Input placeholder="Company/Organization name" />
                        </div>
                        <div className="space-y-2">
                          <Label>Designation</Label>
                          <Input placeholder="Your job title" />
                        </div>
                        <div className="space-y-2">
                          <Label>From Date</Label>
                          <Input type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label>To Date</Label>
                          <Input type="date" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Job Responsibilities</Label>
                        <Textarea placeholder="Describe your key responsibilities" />
                      </div>
                    </div>

                    <Button type="button" variant="outline" className="w-full">
                      + Add More Experience
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Documents</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="photo">Recent Photograph *</Label>
                      <Input id="photo" type="file" accept="image/*" required />
                      <p className="text-sm text-muted-foreground">Upload passport size photo (max 200KB)</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cv">CV / Resume</Label>
                      <Input id="cv" type="file" accept=".pdf,.doc,.docx" />
                      <p className="text-sm text-muted-foreground">Upload your CV (PDF or Word format, max 2MB)</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="certificates">Educational Certificates</Label>
                      <Input id="certificates" type="file" accept=".pdf" multiple />
                      <p className="text-sm text-muted-foreground">Upload scanned copies of degrees/certificates (PDF format)</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="experience-letters">Experience Letters</Label>
                      <Input id="experience-letters" type="file" accept=".pdf" multiple />
                      <p className="text-sm text-muted-foreground">Upload experience/service letters if applicable (PDF format)</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="review" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Review Your Application</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg border-b pb-2">Personal Information</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><span className="font-medium">Full Name:</span> {formData.fullName || "Not provided"}</div>
                        <div><span className="font-medium">Father's Name:</span> {formData.fatherName || "Not provided"}</div>
                        <div><span className="font-medium">CNIC:</span> {formData.cnic || "Not provided"}</div>
                        <div><span className="font-medium">Date of Birth:</span> {formData.dob || "Not provided"}</div>
                        <div><span className="font-medium">Gender:</span> {formData.gender || "Not provided"}</div>
                        <div><span className="font-medium">Religion:</span> {formData.religion || "Not provided"}</div>
                        <div><span className="font-medium">Email:</span> {formData.email || "Not provided"}</div>
                        <div><span className="font-medium">Phone:</span> {formData.phone || "Not provided"}</div>
                        <div><span className="font-medium">Domicile:</span> {formData.domicile || "Not provided"}</div>
                        <div><span className="font-medium">Nationality:</span> {formData.nationality || "Not provided"}</div>
                        <div className="col-span-2"><span className="font-medium">Address:</span> {formData.address || "Not provided"}</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg border-b pb-2">Educational Qualifications</h3>
                      <div className="space-y-3">
                        <div className="p-3 bg-muted/50 rounded">
                          <h4 className="font-medium mb-2">Matriculation</h4>
                          <div className="text-sm grid grid-cols-3 gap-2">
                            <div>Board: {formData.matric.board || "N/A"}</div>
                            <div>Year: {formData.matric.year || "N/A"}</div>
                            <div>Marks: {formData.matric.marks || "N/A"}</div>
                          </div>
                        </div>
                        <div className="p-3 bg-muted/50 rounded">
                          <h4 className="font-medium mb-2">Intermediate</h4>
                          <div className="text-sm grid grid-cols-3 gap-2">
                            <div>Board: {formData.inter.board || "N/A"}</div>
                            <div>Year: {formData.inter.year || "N/A"}</div>
                            <div>Marks: {formData.inter.marks || "N/A"}</div>
                          </div>
                        </div>
                        <div className="p-3 bg-muted/50 rounded">
                          <h4 className="font-medium mb-2">Bachelor's Degree</h4>
                          <div className="text-sm grid grid-cols-2 gap-2">
                            <div>University: {formData.bachelor.university || "N/A"}</div>
                            <div>Degree: {formData.bachelor.degree || "N/A"}</div>
                            <div>Year: {formData.bachelor.year || "N/A"}</div>
                            <div>CGPA: {formData.bachelor.cgpa || "N/A"}</div>
                          </div>
                        </div>
                        {formData.master.university && (
                          <div className="p-3 bg-muted/50 rounded">
                            <h4 className="font-medium mb-2">Master's Degree</h4>
                            <div className="text-sm grid grid-cols-2 gap-2">
                              <div>University: {formData.master.university}</div>
                              <div>Degree: {formData.master.degree}</div>
                              <div>Year: {formData.master.year}</div>
                              <div>CGPA: {formData.master.cgpa}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg border-b pb-2">Work Experience</h3>
                      {formData.experience[0].organization ? (
                        formData.experience.map((exp, index) => (
                          <div key={index} className="p-3 bg-muted/50 rounded">
                            <div className="text-sm space-y-1">
                              <div><span className="font-medium">Organization:</span> {exp.organization}</div>
                              <div><span className="font-medium">Designation:</span> {exp.designation}</div>
                              <div><span className="font-medium">Duration:</span> {exp.from} to {exp.to}</div>
                              {exp.responsibilities && (
                                <div><span className="font-medium">Responsibilities:</span> {exp.responsibilities}</div>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No work experience provided</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="flex gap-4 mt-8">
              {activeTab !== "personal" && (
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    const tabs = ["personal", "education", "experience", "documents", "review"];
                    const currentIndex = tabs.indexOf(activeTab);
                    if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1]);
                  }}
                >
                  Previous
                </Button>
              )}
              
              {activeTab !== "review" ? (
                <Button 
                  type="button"
                  onClick={() => {
                    const tabs = ["personal", "education", "experience", "documents", "review"];
                    const currentIndex = tabs.indexOf(activeTab);
                    if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1]);
                  }}
                >
                  Next
                </Button>
              ) : (
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  Submit Application
                </Button>
              )}
            </div>
          </form>
        </div>
      </main>

      <Footer />
        </>
      )}
    </div>
  );
};

export default ApplicationForm;
