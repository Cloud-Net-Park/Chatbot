import { useState } from "react";
import { Save, Bell, Shield, Palette } from "lucide-react";
import { useAuth } from "../../../supabase/auth";

export default function SettingsSection() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-[24px]">
      <div>
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Settings
        </h1>
        <p
          className="text-[14px] font-inter mt-[5px]"
          style={{ color: "#8a8070" }}
        >
          Manage your chatbot and dashboard preferences
        </p>
      </div>

      <div className="space-y-[20px] max-w-[600px]">
        {/* Account */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <div className="flex items-center gap-[10px] mb-[15px]">
            <Shield className="w-[18px] h-[18px]" style={{ color: "#D4A853" }} />
            <h3
              className="font-playfair text-[18px] font-semibold"
              style={{ color: "#faf5eb" }}
            >
              Account
            </h3>
          </div>
          <div className="space-y-[10px]">
            <div>
              <label
                className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[5px] block"
                style={{ color: "#8a8070" }}
              >
                Email
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter opacity-60"
                style={{
                  background: "#0f0d0a",
                  border: "1px solid #3a3330",
                  color: "#faf5eb",
                }}
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <div className="flex items-center gap-[10px] mb-[15px]">
            <Bell className="w-[18px] h-[18px]" style={{ color: "#D4A853" }} />
            <h3
              className="font-playfair text-[18px] font-semibold"
              style={{ color: "#faf5eb" }}
            >
              Notifications
            </h3>
          </div>
          <div className="space-y-[12px]">
            {[
              "Email notifications for new leads",
              "Daily summary report",
              "Alert when bot can't answer",
            ].map((item) => (
              <label
                key={item}
                className="flex items-center justify-between cursor-pointer"
              >
                <span
                  className="text-[13px] font-inter"
                  style={{ color: "#faf5eb" }}
                >
                  {item}
                </span>
                <div
                  className="w-[36px] h-[20px] rounded-full relative cursor-pointer transition-all duration-200"
                  style={{ background: "#3a3330" }}
                >
                  <div
                    className="w-[16px] h-[16px] rounded-full absolute top-[2px] left-[2px] transition-all duration-200"
                    style={{ background: "#8a8070" }}
                  />
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Chatbot appearance */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <div className="flex items-center gap-[10px] mb-[15px]">
            <Palette className="w-[18px] h-[18px]" style={{ color: "#D4A853" }} />
            <h3
              className="font-playfair text-[18px] font-semibold"
              style={{ color: "#faf5eb" }}
            >
              Chatbot Appearance
            </h3>
          </div>
          <div className="space-y-[10px]">
            <div>
              <label
                className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[5px] block"
                style={{ color: "#8a8070" }}
              >
                Welcome Message
              </label>
              <textarea
                defaultValue="Welcome to KPR College of Arts, Science and Research! How can I help you today?"
                rows={3}
                className="w-full rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter outline-none resize-none transition-all duration-200"
                style={{
                  background: "#0f0d0a",
                  border: "1px solid #3a3330",
                  color: "#faf5eb",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#D4A853";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#3a3330";
                }}
              />
            </div>
            <div>
              <label
                className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[5px] block"
                style={{ color: "#8a8070" }}
              >
                Bot Name
              </label>
              <input
                type="text"
                defaultValue="KPR College"
                className="w-full rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter outline-none transition-all duration-200"
                style={{
                  background: "#0f0d0a",
                  border: "1px solid #3a3330",
                  color: "#faf5eb",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#D4A853";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#3a3330";
                }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-[6px] rounded-[4px] px-[16px] py-[8px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
          style={{
            background: saved ? "#4ade80" : "#D4A853",
            color: "#0f0d0a",
          }}
        >
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
