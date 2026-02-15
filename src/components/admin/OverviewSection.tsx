import { useEffect, useState } from "react";
import { getDashboardStats } from "@/lib/chatbot-api";
import { MessageSquare, UserPlus, BarChart3, TrendingUp } from "lucide-react";

interface Stats {
  totalConversations: number;
  newLeadsToday: number;
  responseRate: number;
  topQuestions: { topic: string; count: number }[];
  totalMessages: number;
}

export default function OverviewSection() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error("Error loading stats:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-[20px]">
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Dashboard
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="rounded-[4px] p-[20px] animate-pulse"
              style={{
                background: "#1a1714",
                border: "1px solid #2a2320",
              }}
            >
              <div
                className="h-3 w-20 rounded mb-3"
                style={{ background: "#2a2320" }}
              />
              <div
                className="h-8 w-16 rounded"
                style={{ background: "#2a2320" }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      label: "TOTAL CONVERSATIONS",
      value: stats?.totalConversations || 0,
      icon: MessageSquare,
      accent: "#D4A853",
    },
    {
      label: "NEW LEADS TODAY",
      value: stats?.newLeadsToday || 0,
      icon: UserPlus,
      accent: "#4ade80",
    },
    {
      label: "RESPONSE RATE",
      value: `${stats?.responseRate || 0}%`,
      icon: BarChart3,
      accent: "#60a5fa",
    },
    {
      label: "TOTAL MESSAGES",
      value: stats?.totalMessages || 0,
      icon: TrendingUp,
      accent: "#c084fc",
    },
  ];

  return (
    <div className="space-y-[24px]">
      <div>
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Dashboard
        </h1>
        <p
          className="text-[14px] font-inter mt-[5px]"
          style={{ color: "#8a8070" }}
        >
          Overview of your chatbot performance and leads
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-[4px] p-[20px] transition-all duration-200"
              style={{
                background: "#1a1714",
                border: "1px solid #2a2320",
                boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 14px rgba(40,30,20,0.15), 0 2px 8px rgba(0,0,0,0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 2px 8px rgba(0,0,0,0.35)";
              }}
            >
              <div className="flex items-center justify-between mb-[10px]">
                <span
                  className="text-[11px] font-inter font-medium uppercase tracking-[0.05em]"
                  style={{ color: "#8a8070" }}
                >
                  {card.label}
                </span>
                <Icon
                  className="w-[16px] h-[16px]"
                  style={{ color: card.accent }}
                />
              </div>
              <span
                className="font-playfair text-[32px] font-bold"
                style={{ color: "#faf5eb" }}
              >
                {card.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Top questions */}
      {stats?.topQuestions && stats.topQuestions.length > 0 && (
        <div
          className="rounded-[4px] p-[20px]"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <h3
            className="font-playfair text-[20px] font-semibold mb-[15px]"
            style={{ color: "#faf5eb" }}
          >
            Most Asked Topics
          </h3>
          <div className="space-y-[10px]">
            {stats.topQuestions.map((q) => (
              <div key={q.topic} className="flex items-center gap-[15px]">
                <span
                  className="text-[13px] font-inter w-[100px] font-medium"
                  style={{ color: "#faf5eb" }}
                >
                  {q.topic}
                </span>
                <div className="flex-1 h-[6px] rounded-full overflow-hidden" style={{ background: "#2a2320" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      background: "#D4A853",
                      width: `${Math.min(
                        (q.count / Math.max(...stats.topQuestions.map((x) => x.count))) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
                <span
                  className="text-[12px] font-inter font-medium w-[30px] text-right"
                  style={{ color: "#8a8070" }}
                >
                  {q.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
