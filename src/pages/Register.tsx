import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export default function Register() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    mobileNumber: "",
    branch: "",
    paymentMethod: "cash" as "cash" | "online",
    utrNumber: "",
    cashId: "",
  });

  const [otp, setOtp] = useState("");
  const [idPhoto, setIdPhoto] = useState<File | null>(null);
  const [screenshot, setScreenshot] = useState<File | null>(null);

  const handleSendOTP = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-otp", {
        body: { email: formData.email, type: "email" },
      });

      if (error) throw error;

      toast({
        title: "OTP Sent",
        description: "Please check your email for the verification code.",
      });
      setStep(2);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("verify-otp", {
        body: { email: formData.email, otp },
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error);
      }

      toast({
        title: "Email Verified",
        description: "Your email has been verified successfully.",
      });
      setStep(3);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Upload ID photo
      if (!idPhoto) {
        throw new Error("Please upload your ID photo");
      }

      const idPhotoPath = `${Date.now()}-${idPhoto.name}`;
      const { error: idPhotoError } = await supabase.storage
        .from("student-photos")
        .upload(idPhotoPath, idPhoto);

      if (idPhotoError) throw idPhotoError;

      // Upload screenshot if online payment
      let screenshotPath = null;
      if (formData.paymentMethod === "online") {
        if (!screenshot) {
          throw new Error("Please upload payment screenshot");
        }
        screenshotPath = `${Date.now()}-${screenshot.name}`;
        const { error: screenshotError } = await supabase.storage
          .from("registration-screenshots")
          .upload(screenshotPath, screenshot);

        if (screenshotError) throw screenshotError;
      }

      // Create registration
      const { data: registration, error: regError } = await supabase
        .from("student_registrations")
        .insert({
          first_name: formData.firstName,
          middle_name: formData.middleName || null,
          last_name: formData.lastName,
          email: formData.email,
          mobile_number: formData.mobileNumber,
          branch: formData.branch,
          payment_method: formData.paymentMethod,
          utr_number: formData.paymentMethod === "online" ? formData.utrNumber : null,
          cash_id: formData.paymentMethod === "cash" ? formData.cashId : null,
          screenshot_url: screenshotPath,
          id_photo_url: idPhotoPath,
          email_verified: true,
          mobile_verified: false,
        })
        .select()
        .single();

      if (regError) throw regError;

      // Trigger AI verification
      await supabase.functions.invoke("verify-registration", {
        body: { registrationId: registration.id },
      });

      toast({
        title: "Registration Submitted",
        description: "Your registration is being verified. You'll receive an email once approved.",
      });

      navigate("/");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-secondary/20">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Student Registration</CardTitle>
          <CardDescription>Step {step} of 3</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number *</Label>
                <Input
                  id="mobile"
                  type="tel"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="branch">Branch *</Label>
                <Input
                  id="branch"
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method *</Label>
                <Select
                  value={formData.paymentMethod}
                  onValueChange={(value: "cash" | "online") =>
                    setFormData({ ...formData, paymentMethod: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.paymentMethod === "online" && (
                <div className="space-y-2">
                  <Label htmlFor="utr">UTR Number *</Label>
                  <Input
                    id="utr"
                    value={formData.utrNumber}
                    onChange={(e) => setFormData({ ...formData, utrNumber: e.target.value })}
                    required
                  />
                </div>
              )}

              {formData.paymentMethod === "cash" && (
                <div className="space-y-2">
                  <Label htmlFor="cashId">Cash ID *</Label>
                  <Input
                    id="cashId"
                    value={formData.cashId}
                    onChange={(e) => setFormData({ ...formData, cashId: e.target.value })}
                    required
                  />
                </div>
              )}

              <Button onClick={handleSendOTP} disabled={loading} className="w-full">
                {loading ? "Sending..." : "Send Verification Code"}
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP sent to {formData.email}</Label>
                <Input
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  placeholder="123456"
                />
              </div>
              <Button onClick={handleVerifyOTP} disabled={loading} className="w-full">
                {loading ? "Verifying..." : "Verify OTP"}
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="idPhoto">ID Photo *</Label>
                <Input
                  id="idPhoto"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setIdPhoto(e.target.files?.[0] || null)}
                  required
                />
              </div>

              {formData.paymentMethod === "online" && (
                <div className="space-y-2">
                  <Label htmlFor="screenshot">Payment Screenshot *</Label>
                  <Input
                    id="screenshot"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
                    required
                  />
                </div>
              )}

              <Button onClick={handleSubmit} disabled={loading} className="w-full">
                {loading ? "Submitting..." : "Submit Registration"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
