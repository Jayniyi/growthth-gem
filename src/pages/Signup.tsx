import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { toast } from "sonner";

export default function Signup() {
  const [logo, setLogo] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(file);
      setPreview(URL.createObjectURL(file)); // instant preview
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      toast(`Signup failed: ${error.message}`);
    } else {
      toast("Signup successful! Check your email for confirmation.");
      navigate("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-5xl grid lg:grid-cols-2 overflow-hidden shadow-2xl border border-border">
        {/* Left Side (Brand / Image) */}
        <div className="relative hidden lg:flex flex-col justify-between bg-gradient-primary text-white p-10">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">GrowSuite</h1>
            <Link
              to="/"
              className="text-sm bg-white/20 px-4 py-1 rounded-full hover:bg-white/30 transition"
            >
              Back to website →
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <img
              src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Business signup illustration"
              className="rounded-xl shadow-lg object-cover"
            />
          </div>

          <p className="text-lg text-white/90 mt-6">
            Empowering Small Businesses to Shine Online 🚀
          </p>
        </div>

        {/* Right Side (Form) */}
        <CardContent className="p-10 flex flex-col justify-center bg-card">
          <div className="max-w-md w-full mx-auto space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Create your account
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
                  Log in
                </Link>
              </p>
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <Input
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <Input
                placeholder="Phone number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Input
                placeholder="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <Input
                placeholder="Business name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
              <Input
                placeholder="Business type (e.g. Restaurant, Clothing, Tech)"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
              />
              <Input
                placeholder="Business address"
                value={businessAddress}
                onChange={(e) => setBusinessAddress(e.target.value)}
              />

              {/* Business Logo Upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Upload Business Logo
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="cursor-pointer"
                />
                {preview && (
                  <div className="mt-3">
                    <img
                      src={preview}
                      alt="Business Logo Preview"
                      className="w-20 h-20 rounded-lg object-cover border"
                    />
                  </div>
                )}
              </div>

              {/* Terms */}
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <label
                  htmlFor="terms"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  I agree to the{" "}
                  <Link to="/terms" className="text-primary hover:underline">
                    Terms & Conditions
                  </Link>
                </label>
              </div>

              {/* Signup Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:opacity-90 text-primary-foreground font-semibold shadow-lg"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create account"}
              </Button>
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}
            </form>

            {/* Divider */}
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">
                or register with
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Social Signups */}
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5 mr-2"
                />
                Google
              </Button>
              <Button variant="outline" className="w-full">
                <img
                  src="https://www.svgrepo.com/show/475633/apple.svg"
                  alt="Apple"
                  className="w-5 h-5 mr-2"
                />
                Apple
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
