import { useEffect, useState } from "react";
import { getDashboardStats, getLeads, type ChatLead } from "@/lib/chatbot-api";
import { format, subDays, isSameDay } from "date-fns";

interface Stats {
  totalConversations: number;
  newLeadsToday: number;
  responseRate: number;
  topQuestions: { topic: string; count: number }[];
  totalMessages: number;
}

export default function AnalyticsSection() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [leads, setLeads] = useState<ChatLead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsData, leadsData] = await Promise.all([
        getDashboardStats(),
        getLeads(),
      ]);
      setStats(statsData);
      setLeads(leadsData);
    } catch (err) {
      console.error("Error loading analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  // Compute last 7 days lead counts
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    const count = leads.filter((l) =>
      isSameDay(new Date(l.created_at), date)
    ).length;
    return {
      label: format(date, "MMM dd"),
      count,
    };
  });

  const maxDayCount = Math.max(...last7Days.map((d) => d.count), 1);

  // Status breakdown
  const statusCounts = leads.reduce(
    (acc, l) => {
      acc[l.status] = (acc[l.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const statusColors: Record<string, string> = {
    new: "#4ade80",
    contacted: "#60a5fa",
    converted: "#D4A853",
  };

  if (loading) {
    return (
      <div className="space-y-[20px]">
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Analytics
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-[200px] rounded-[4px] animate-pulse"
              style={{ background: "#1a1714" }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-[24px]">
      <div>
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Analytics
        </h1>
        <p
          className="text-[14px] font-inter mt-[5px]"
          style={{ color: "#8a8070" }}
        >
          Insights and performance metrics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
        {/* Leads over last 7 days - bar chart */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <h3
            className="font-playfair text-[20px] font-semibold mb-[20px]"
            style={{ color: "#faf5eb" }}
          >
            Leads — Last 7 Days
          </h3>
          <div className="flex items-end gap-[8px] h-[150px]">
            {last7Days.map((day) => (
              <div
                key={day.label}
                className="flex-1 flex flex-col items-center gap-[5px]"
              >
                <span
                  className="text-[11px] font-inter font-medium"
                  style={{ color: "#D4A853" }}
                >
                  {day.count}
                </span>
                <div
                  className="w-full rounded-t-[2px] transition-all duration-500"
                  style={{
                    background: "#D4A853",
                    height: `${Math.max(
                      (day.count / maxDayCount) * 120,
                      4
                    )}px`,
                    opacity: day.count > 0 ? 1 : 0.3,
                  }}
                />
                <span
                  className="text-[10px] font-inter"
                  style={{ color: "#8a8070" }}
                >
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Status breakdown */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <h3
            className="font-playfair text-[20px] font-semibold mb-[20px]"
            style={{ color: "#faf5eb" }}
          >
            Lead Status Breakdown
          </h3>
          <div className="space-y-[15px]">
            {Object.entries(statusCounts).map(([status, count]) => {
              const total = leads.length || 1;
              const percentage = Math.round((Number(count) / total) * 100);
              return (
                <div key={status} className="space-y-[5px]">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[13px] font-inter font-medium capitalize"
                      style={{
                        color: statusColors[status] || "#8a8070",
                      }}
                    >
                      {status}
                    </span>
                    <span
                      className="text-[12px] font-inter"
                      style={{ color: "#8a8070" }}
                    >
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div
                    className="w-full h-[6px] rounded-full overflow-hidden"
                    style={{ background: "#2a2320" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        background: statusColors[status] || "#8a8070",
                        width: `${percentage}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
            {Object.keys(statusCounts).length === 0 && (
              <p
                className="text-center text-[13px] font-inter py-[20px]"
                style={{ color: "#8a8070" }}
              >
                No data available yet
              </p>
            )}
          </div>
        </div>

        {/* Top questions */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <h3
            className="font-playfair text-[20px] font-semibold mb-[20px]"
            style={{ color: "#faf5eb" }}
          >
            Most Asked Topics
          </h3>
          {stats?.topQuestions && stats.topQuestions.length > 0 ? (
            <div className="space-y-[12px]">
              {stats.topQuestions.map((q, i) => (
                <div
                  key={q.topic}
                  className="flex items-center gap-[12px]"
                >
                  <span
                    className="w-[20px] text-[18px] font-playfair font-bold"
                    style={{ color: "#D4A853" }}
                  >
                    {i + 1}
                  </span>
                  <span
                    className="flex-1 text-[13px] font-inter font-medium"
                    style={{ color: "#faf5eb" }}
                  >
                    {q.topic}
                  </span>
                  <span
                    className="text-[12px] font-inter"
                    style={{ color: "#8a8070" }}
                  >
                    {q.count} questions
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p
              className="text-center text-[13px] font-inter py-[20px]"
              style={{ color: "#8a8070" }}
            >
              No data available yet
            </p>
          )}
        </div>

        {/* Quick stats summary */}
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <h3
            className="font-playfair text-[20px] font-semibold mb-[20px]"
            style={{ color: "#faf5eb" }}
          >
            Key Metrics
          </h3>
          <div className="grid grid-cols-2 gap-[15px]">
            {[
              {
                label: "Total Leads",
                value: stats?.totalConversations || 0,
              },
              { label: "New Today", value: stats?.newLeadsToday || 0 },
              {
                label: "Response Rate",
                value: `${stats?.responseRate || 0}%`,
              },
              {
                label: "Total Messages",
                value: stats?.totalMessages || 0,
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-[4px] p-[12px]"
                style={{ background: "#0f0d0a", border: "1px solid #2a2320" }}
              >
                <span
                  className="text-[10px] font-inter font-medium uppercase tracking-[0.05em] block mb-[4px]"
                  style={{ color: "#8a8070" }}
                >
                  {metric.label}
                </span>
                <span
                  className="font-playfair text-[24px] font-bold"
                  style={{ color: "#faf5eb" }}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
