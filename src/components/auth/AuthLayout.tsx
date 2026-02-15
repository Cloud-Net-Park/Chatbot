import { ReactNode } from "react";
import { Link } from "react-router-dom";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "#0f0d0a", color: "#faf5eb" }}>
      {/* Navigation */}
      <header
        className="fixed top-0 z-50 w-full backdrop-blur-md"
        style={{
          background: "rgba(15,13,10,0.9)",
          borderBottom: "1px solid #2a2320",
        }}
      >
        <div className="max-w-[980px] mx-auto flex h-[56px] items-center justify-between px-[20px]">
          <Link to="/" className="flex items-center gap-[10px]">
            <div
              className="w-[32px] h-[32px] rounded-full flex items-center justify-center"
              style={{ background: "#D4A853" }}
            >
              <span
                className="font-playfair text-[13px] font-bold"
                style={{ color: "#0f0d0a" }}
              >
                K
              </span>
            </div>
            <span className="font-playfair text-[18px] font-bold" style={{ color: "#faf5eb" }}>
              KPR College
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-[20px]">
            <Link
              to="/"
              className="text-[13px] font-inter transition-colors duration-200"
              style={{ color: "#8a8070" }}
            >
              Home
            </Link>
          </nav>
        </div>
      </header>

      <div className="min-h-screen flex items-center justify-center pt-[56px]">
        <div className="max-w-md w-full px-[20px]">
          <div className="text-center mb-[30px]">
            <h2
              className="font-playfair text-[32px] font-bold tracking-tight"
              style={{ color: "#faf5eb" }}
            >
              Admin Portal
            </h2>
            <p
              className="text-[15px] font-inter mt-[8px]"
              style={{ color: "#8a8070" }}
            >
              Sign in to manage your chatbot dashboard
            </p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
