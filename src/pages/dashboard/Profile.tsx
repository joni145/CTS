import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Upload } from "lucide-react";

export default function Profile() {
  const { user, profile }: any = useOutletContext();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    father_name: "",
    email: "",
    phone: "",
    cnic: "",
    date_of_birth: "",
    gender: "",
    address: "",
    city: "",
    province: "",
    postal_code: "",
    postal_district: "",
    permanent_address: "",
    permanent_city: "",
    permanent_district: "",
    qualification: "",
    institution: "",
    profile_picture_url: "",
    test_center_location: "",
    office_phone: "",
    residence_phone: "",
    mobile_phone: "",
    is_government_servant: false,
    government_service_years: 0,
    is_disabled: false,
    disability_nature: "",
    religion: "",
    fluent_in_english: false,
    domicile_province: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        father_name: profile.father_name || "",
        email: profile.email || user?.email || "",
        phone: profile.phone || "",
        cnic: profile.cnic || "",
        date_of_birth: profile.date_of_birth || "",
        gender: profile.gender || "",
        address: profile.address || "",
        city: profile.city || "",
        province: profile.province || "",
        postal_code: profile.postal_code || "",
        postal_district: profile.postal_district || "",
        permanent_address: profile.permanent_address || "",
        permanent_city: profile.permanent_city || "",
        permanent_district: profile.permanent_district || "",
        qualification: profile.qualification || "",
        institution: profile.institution || "",
        profile_picture_url: profile.profile_picture_url || "",
        test_center_location: profile.test_center_location || "",
        office_phone: profile.office_phone || "",
        residence_phone: profile.residence_phone || "",
        mobile_phone: profile.mobile_phone || "",
        is_government_servant: profile.is_government_servant || false,
        government_service_years: profile.government_service_years || 0,
        is_disabled: profile.is_disabled || false,
        disability_nature: profile.disability_nature || "",
        religion: profile.religion || "",
        fluent_in_english: profile.fluent_in_english || false,
        domicile_province: profile.domicile_province || "",
      });
    }
  }, [profile, user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, name, value, type } = e.target as any;
    const fieldName = id || name;
    const fieldValue = type === 'number' ? (value === '' ? 0 : parseInt(value)) : value;
    setFormData({ ...formData, [fieldName]: fieldValue });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const requiredFields = [
        formData.full_name,
        formData.father_name,
        formData.cnic,
        formData.date_of_birth,
        formData.gender,
        formData.mobile_phone,
        formData.address,
        formData.city,
        formData.domicile_province,
      ];
      const isProfileComplete = requiredFields.every((field) => field && field.toString().trim() !== "");

      const { error } = await supabase
        .from("profiles")
        .update({
          ...formData,
          profile_completed: isProfileComplete,
        })
        .eq("id", user.id);

      if (error) throw error;

      toast.success("Profile updated successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const getInitials = () => {
    if (formData.full_name) {
      return formData.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return 'U';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground">Complete your profile information for test applications</p>
      </div>

      {!profile?.profile_completed && (
        <Card className="border-orange-500 bg-orange-50 dark:bg-orange-950/20">
          <CardContent className="pt-6">
            <p className="text-sm text-orange-800 dark:text-orange-200">
              Please complete all required fields to apply for tests. Required fields are marked with *.
            </p>
          </CardContent>
        </Card>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile Picture</CardTitle>
            <CardDescription>Upload a recent passport-size photograph with blue background</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <Avatar className="h-32 w-32">
              <AvatarFallback className="text-3xl">
                {getInitials()}
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" type="button" disabled>
              <Upload className="mr-2 h-4 w-4" />
              Upload Photo
            </Button>
            <p className="text-xs text-muted-foreground">
              Passport size color photograph not older than 6 months having blue background
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Enter your personal details as per CNIC</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="full_name">Name in Full *</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="father_name">Father's Name *</Label>
                <Input
                  id="father_name"
                  value={formData.father_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cnic">CNIC Number *</Label>
                <Input
                  id="cnic"
                  placeholder="XXXXX-XXXXXXX-X"
                  value={formData.cnic}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date_of_birth">Date of Birth *</Label>
                <Input
                  id="date_of_birth"
                  type="date"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <select
                  id="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="religion">Religion</Label>
                <select
                  id="religion"
                  value={formData.religion}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select Religion</option>
                  <option value="muslim">Muslim</option>
                  <option value="non-muslim">Non Muslim</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Fluent in English?</Label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="fluent_in_english"
                    checked={formData.fluent_in_english === true}
                    onChange={() => setFormData({ ...formData, fluent_in_english: true })}
                    className="h-4 w-4"
                  />
                  <span>Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="fluent_in_english"
                    checked={formData.fluent_in_english === false}
                    onChange={() => setFormData({ ...formData, fluent_in_english: false })}
                    className="h-4 w-4"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="office_phone">Phone No (Office)</Label>
                <Input
                  id="office_phone"
                  value={formData.office_phone}
                  onChange={handleChange}
                  placeholder="City Code - Phone No"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="residence_phone">Phone No (Residence)</Label>
                <Input
                  id="residence_phone"
                  value={formData.residence_phone}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mobile_phone">Mobile *</Label>
                <Input
                  id="mobile_phone"
                  value={formData.mobile_phone}
                  onChange={handleChange}
                  placeholder="03XX-XXXXXXX"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                disabled
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Address Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Postal Address *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={handleChange}
                rows={2}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="postal_district">District</Label>
                <Input
                  id="postal_district"
                  value={formData.postal_district}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="permanent_address">Permanent Address</Label>
              <Textarea
                id="permanent_address"
                value={formData.permanent_address}
                onChange={handleChange}
                rows={2}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="permanent_city">City</Label>
                <Input
                  id="permanent_city"
                  value={formData.permanent_city}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="permanent_district">District</Label>
                <Input
                  id="permanent_district"
                  value={formData.permanent_district}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="postal_code">Postal Code</Label>
              <Input
                id="postal_code"
                value={formData.postal_code}
                onChange={handleChange}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Province of Domicile *</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-4">
              {[
                { value: "punjab", label: "Punjab" },
                { value: "kpk", label: "Khyber Pakhtunkhwa" },
                { value: "balochistan", label: "Balochistan" },
                { value: "sindh_urban", label: "Sindh (urban)" },
                { value: "sindh_rural", label: "Sindh (Rural)" },
                { value: "ajk", label: "AJK" },
                { value: "gilgit_baltistan", label: "Gilgit Baltistan" },
                { value: "islamabad", label: "Islamabad" },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-2 border rounded-md p-3 cursor-pointer hover:bg-accent">
                  <input
                    type="radio"
                    name="domicile_province"
                    value={option.value}
                    checked={formData.domicile_province === option.value}
                    onChange={handleChange}
                    className="h-4 w-4"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Test Center Location</CardTitle>
            <CardDescription>Subject to minimum 200 candidates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-5">
              {[
                { value: "isb_rwp", label: "ISB/ RWP" },
                { value: "lahore", label: "Lahore" },
                { value: "peshawar", label: "Peshawar" },
                { value: "karachi", label: "Karachi" },
                { value: "quetta", label: "Quetta" },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-2 border rounded-md p-3 cursor-pointer hover:bg-accent">
                  <input
                    type="radio"
                    name="test_center_location"
                    value={option.value}
                    checked={formData.test_center_location === option.value}
                    onChange={handleChange}
                    className="h-4 w-4"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Are you Government Servant?</Label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="is_government_servant"
                    checked={formData.is_government_servant === true}
                    onChange={() => setFormData({ ...formData, is_government_servant: true })}
                    className="h-4 w-4"
                  />
                  <span>Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="is_government_servant"
                    checked={formData.is_government_servant === false}
                    onChange={() => setFormData({ ...formData, is_government_servant: false })}
                    className="h-4 w-4"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>

            {formData.is_government_servant && (
              <div className="space-y-2">
                <Label htmlFor="government_service_years">Years of Continuous Experience</Label>
                <Input
                  id="government_service_years"
                  type="number"
                  value={formData.government_service_years}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label>Are you Disable Person?</Label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="is_disabled"
                    checked={formData.is_disabled === true}
                    onChange={() => setFormData({ ...formData, is_disabled: true })}
                    className="h-4 w-4"
                  />
                  <span>Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="is_disabled"
                    checked={formData.is_disabled === false}
                    onChange={() => setFormData({ ...formData, is_disabled: false })}
                    className="h-4 w-4"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>

            {formData.is_disabled && (
              <div className="space-y-2">
                <Label htmlFor="disability_nature">Nature of Disability</Label>
                <Input
                  id="disability_nature"
                  value={formData.disability_nature}
                  onChange={handleChange}
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Educational Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="qualification">Highest Qualification</Label>
                <select
                  id="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select Qualification</option>
                  <option value="matric">Matric / Equivalent (10 Years)</option>
                  <option value="intermediate">Intermediate (12 Years)</option>
                  <option value="bachelor">Bachelor (14 Years)</option>
                  <option value="bachelor_hons">Bachelor (Hons)/ Master</option>
                  <option value="ms_mphil_phd">MS / M.Phil/PhD</option>
                  <option value="diploma">Diploma / Certificate</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution">Board / University / Institute</Label>
                <Input
                  id="institution"
                  value={formData.institution}
                  onChange={handleChange}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Saving..." : "Save Profile"}
        </Button>
      </form>
    </div>
  );
}
