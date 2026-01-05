import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setError(error.message);
      toast("Login failed: " + error.message);
    } else {
      toast("Login successful! Welcome back.");
      navigate("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-5xl grid lg:grid-cols-2 overflow-hidden shadow-2xl border border-border">
        {/* Left Side (Image / Branding) */}
        <div className="relative hidden lg:flex flex-col justify-between bg-gradient-primary text-white p-10">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">GrowthSuite</h1>
            <Link
              to="/"
              className="text-sm bg-white/20 px-4 py-1 rounded-full hover:bg-white/30 transition"
            >
              Back to website →
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Business illustration"
              className="rounded-xl shadow-lg object-cover"
            />
          </div>

          <p className="text-lg text-white/90 mt-6">
            Capturing Growth, Creating Opportunities ✨
          </p>
        </div>

        {/* Right Side (Form) */}
        <CardContent className="p-10 flex flex-col justify-center bg-card">
          <div className="max-w-md w-full mx-auto space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Sign in to your account
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-primary hover:underline">
                  Create one
                </Link>
              </p>
            </div>

            <form
              onSubmit={handleLogin}
              className="bg-white/80 p-8 rounded-2xl shadow-lg max-w-md w-full space-y-6"
            >
              <div className="space-y-4">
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
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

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

              <Button
                type="submit"
                className="w-full bg-primary hover:opacity-90 text-primary-foreground font-semibold shadow-lg"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>
            </form>

            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>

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
