import { useState } from "react";
import { useAuth } from "../../../supabase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signIn(email, password);
      navigate("/");
    } catch (error) {
      setError("Invalid email or password");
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
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-[12px] font-inter font-medium uppercase tracking-[0.05em]" style={{ color: "#8a8070" }}>Password</Label>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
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
          </div>
          {error && <p className="text-[12px] font-inter" style={{ color: "#ef4444" }}>{error}</p>}
          <Button
            type="submit"
            className="w-full h-[40px] rounded-[4px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
            style={{ background: "#D4A853", color: "#0f0d0a" }}
          >
            Sign in
          </Button>

          <div className="text-[13px] text-center font-inter" style={{ color: "#8a8070" }}>
            Don't have an account?{" "}
            <Link to="/signup" className="font-medium" style={{ color: "#D4A853" }}>
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
