import { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import OverviewSection from "@/components/admin/OverviewSection";
import LeadsSection from "@/components/admin/LeadsSection";
import ConversationsSection from "@/components/admin/ConversationsSection";
import AnalyticsSection from "@/components/admin/AnalyticsSection";
import KnowledgeSection from "@/components/admin/KnowledgeSection";
import SettingsSection from "@/components/admin/SettingsSection";

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("overview");

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <OverviewSection />;
      case "leads":
        return <LeadsSection />;
      case "conversations":
        return <ConversationsSection />;
      case "analytics":
        return <AnalyticsSection />;
      case "knowledge":
        return <KnowledgeSection />;
      case "settings":
        return <SettingsSection />;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#0f0d0a" }}>
      <AdminSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <main
        className="ml-[240px] min-h-screen p-[24px]"
        style={{ background: "#0f0d0a" }}
      >
        {renderSection()}
      </main>
    </div>
  );
}
