import { useState } from "react";
import { useAuth } from "../../../supabase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { toast } from "sonner";

export default function SignUpForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signUp(email, password, fullName);
      toast(
        "Account created successfully",
        {
          description: "Please check your email to verify your account.",
          duration: 5000,
        }
      );
      navigate("/login");
    } catch (error) {
      setError("Error creating account");
    }
  };

  return (
    <AuthLayout>
      <div
        className="rounded-[4px] p-[30px] w-full max-w-md mx-auto"
        style={{
          background: "#1a1714",
          border: "1px solid #2a2320",
          boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-[20px]">
          <div className="space-y-[5px]">
            <Label htmlFor="fullName" className="text-[12px] font-inter font-medium uppercase tracking-[0.05em]" style={{ color: "#8a8070" }}>Full Name</Label>
            <Input
              id="fullName"
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="h-[40px] rounded-[4px] text-[13px] font-inter outline-none"
              style={{
                background: "#0f0d0a",
                border: "1px solid #3a3330",
                color: "#faf5eb",
              }}
            />
          </div>
          <div className="space-y-[5px]">
            <Label htmlFor="email" className="text-[12px] font-inter font-medium uppercase tracking-[0.05em]" style={{ color: "#8a8070" }}>Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-[40px] rounded-[4px] text-[13px] font-inter outline-none"
              style={{
                background: "#0f0d0a",
                border: "1px solid #3a3330",
                color: "#faf5eb",
              }}
            />
          </div>
          <div className="space-y-[5px]">
            <Label htmlFor="password" className="text-[12px] font-inter font-medium uppercase tracking-[0.05em]" style={{ color: "#8a8070" }}>Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-[40px] rounded-[4px] text-[13px] font-inter outline-none"
              style={{
                background: "#0f0d0a",
                border: "1px solid #3a3330",
                color: "#faf5eb",
              }}
            />
            <p className="text-[11px] font-inter" style={{ color: "#5a5040" }}>Password must be at least 8 characters</p>
          </div>
          {error && <p className="text-[12px] font-inter" style={{ color: "#ef4444" }}>{error}</p>}
          
          <Button 
            type="submit" 
            className="w-full h-[40px] rounded-[4px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
            style={{ background: "#D4A853", color: "#0f0d0a" }}
          >
            Create account
          </Button>
          
          <div className="text-[11px] text-center font-inter" style={{ color: "#5a5040" }}>
            By creating an account, you agree to our{" "}
            <Link to="/" className="font-medium" style={{ color: "#D4A853" }}>
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/" className="font-medium" style={{ color: "#D4A853" }}>
              Privacy Policy
            </Link>
          </div>
          
          <div className="text-[13px] text-center font-inter" style={{ color: "#8a8070" }}>
            Already have an account?{" "}
            <Link to="/login" className="font-medium" style={{ color: "#D4A853" }}>
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
