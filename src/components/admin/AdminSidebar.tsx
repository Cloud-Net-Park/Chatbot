import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  BookOpen,
  Settings,
  LogOut,
  MessageSquare,
} from "lucide-react";
import { useAuth } from "../../../supabase/auth";

interface AdminSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "leads", label: "Leads", icon: Users },
  { id: "conversations", label: "Conversations", icon: MessageSquare },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "knowledge", label: "Knowledge Base", icon: BookOpen },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AdminSidebar({
  activeSection,
  onSectionChange,
}: AdminSidebarProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div
      className="w-[240px] h-screen flex flex-col flex-shrink-0 fixed left-0 top-0 z-40"
      style={{
        background: "#0f0d0a",
        borderRight: "1px solid #2a2320",
      }}
    >
      {/* Logo */}
      <div
        className="px-[20px] py-[20px] flex items-center gap-[10px]"
        style={{ borderBottom: "1px solid #2a2320" }}
      >
        <div
          className="w-[36px] h-[36px] rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: "#D4A853" }}
        >
          <span
            className="font-playfair text-[14px] font-bold"
            style={{ color: "#0f0d0a" }}
          >
            K
          </span>
        </div>
        <div>
          <h2
            className="font-playfair text-[16px] font-bold leading-tight"
            style={{ color: "#faf5eb" }}
          >
            KPR Admin
          </h2>
          <p
            className="text-[10px] font-inter uppercase tracking-[0.05em]"
            style={{ color: "#8a8070" }}
          >
            Dashboard
          </p>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-[10px] py-[15px] space-y-[2px] overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className="w-full flex items-center gap-[10px] px-[12px] py-[8px] rounded-[4px] text-[13px] font-inter font-medium transition-all duration-200"
              style={{
                background: isActive ? "#1a1714" : "transparent",
                color: isActive ? "#D4A853" : "#8a8070",
                border: isActive ? "1px solid #2a2320" : "1px solid transparent",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "#1a1714";
                  e.currentTarget.style.color = "#faf5eb";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#8a8070";
                }
              }}
            >
              <Icon className="w-[16px] h-[16px]" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div
        className="px-[10px] py-[15px]"
        style={{ borderTop: "1px solid #2a2320" }}
      >
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-[10px] px-[12px] py-[8px] rounded-[4px] text-[13px] font-inter font-medium transition-all duration-200"
          style={{ color: "#8a8070" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#1a1714";
            e.currentTarget.style.color = "#ef4444";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#8a8070";
          }}
        >
          <LogOut className="w-[16px] h-[16px]" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
