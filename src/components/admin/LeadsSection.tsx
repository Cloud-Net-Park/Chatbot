import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Trash2,
  Download,
  CheckCircle,
  Search,
  X,
  ChevronDown,
} from "lucide-react";
import {
  getLeads,
  deleteLead,
  deleteLeads,
  updateLeadsStatus,
  getMessages,
  type ChatLead,
  type ChatMessage,
} from "@/lib/chatbot-api";
import { format } from "date-fns";

export default function LeadsSection() {
  const [leads, setLeads] = useState<ChatLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<"created_at" | "name" | "status">(
    "created_at"
  );
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [viewingLead, setViewingLead] = useState<ChatLead | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const loadLeads = useCallback(async () => {
    try {
      const data = await getLeads();
      setLeads(data);
    } catch (err) {
      console.error("Error loading leads:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const handleViewLead = async (lead: ChatLead) => {
    setViewingLead(lead);
    setLoadingMessages(true);
    try {
      const msgs = await getMessages(lead.id);
      setMessages(msgs);
    } catch (err) {
      console.error("Error loading messages:", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (viewingLead?.id === id) setViewingLead(null);
      setSelected((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch (err) {
      console.error("Error deleting lead:", err);
    }
  };

  const handleBulkDelete = async () => {
    if (!confirm(`Delete ${selected.size} selected leads?`)) return;
    try {
      await deleteLeads(Array.from(selected));
      setLeads((prev) => prev.filter((l) => !selected.has(l.id)));
      setSelected(new Set());
      if (viewingLead && selected.has(viewingLead.id)) setViewingLead(null);
    } catch (err) {
      console.error("Error deleting leads:", err);
    }
  };

  const handleBulkMarkContacted = async () => {
    try {
      await updateLeadsStatus(Array.from(selected), "contacted");
      setLeads((prev) =>
        prev.map((l) =>
          selected.has(l.id) ? { ...l, status: "contacted" } : l
        )
      );
      setSelected(new Set());
    } catch (err) {
      console.error("Error updating leads:", err);
    }
  };

  const handleExportCSV = () => {
    const exportLeads =
      selected.size > 0
        ? leads.filter((l) => selected.has(l.id))
        : filteredLeads;

    const headers = ["Name", "Phone", "Email", "Status", "Date"];
    const rows = exportLeads.map((l) => [
      l.name,
      l.phone,
      l.email,
      l.status,
      format(new Date(l.created_at), "yyyy-MM-dd HH:mm"),
    ]);

    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kpr-leads-${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filteredLeads.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filteredLeads.map((l) => l.id)));
    }
  };

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const filteredLeads = leads
    .filter((l) => {
      const matchesSearch =
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.email.toLowerCase().includes(search.toLowerCase()) ||
        l.phone.includes(search);
      const matchesStatus =
        statusFilter === "all" || l.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortField === "created_at")
        return (
          dir *
          (new Date(a.created_at).getTime() -
            new Date(b.created_at).getTime())
        );
      if (sortField === "name")
        return dir * a.name.localeCompare(b.name);
      return dir * a.status.localeCompare(b.status);
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "#4ade80";
      case "contacted":
        return "#60a5fa";
      case "converted":
        return "#D4A853";
      default:
        return "#8a8070";
    }
  };

  if (loading) {
    return (
      <div className="space-y-[20px]">
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Leads
        </h1>
        <div className="space-y-[10px]">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-[48px] rounded-[4px] animate-pulse"
              style={{ background: "#1a1714" }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-[20px]">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="font-playfair text-[36px] font-bold tracking-[0.02em]"
            style={{ color: "#faf5eb" }}
          >
            Leads
          </h1>
          <p
            className="text-[14px] font-inter mt-[5px]"
            style={{ color: "#8a8070" }}
          >
            {leads.length} total leads captured
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-[6px] rounded-[4px] px-[12px] py-[6px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
          style={{
            background: "#D4A853",
            color: "#0f0d0a",
          }}
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex items-center gap-[10px] flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="absolute left-[10px] top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "#8a8070" }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full rounded-[4px] pl-[32px] pr-[12px] py-[8px] text-[13px] font-inter outline-none transition-all duration-200"
            style={{
              background: "#1a1714",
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
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter outline-none cursor-pointer"
          style={{
            background: "#1a1714",
            border: "1px solid #3a3330",
            color: "#faf5eb",
          }}
        >
          <option value="all">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="converted">Converted</option>
        </select>
      </div>

      {/* Bulk actions */}
      <AnimatePresence>
        {selected.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-[10px] rounded-[4px] p-[10px]"
            style={{
              background: "#1a1714",
              border: "1px solid #D4A853",
            }}
          >
            <span
              className="text-[13px] font-inter font-medium"
              style={{ color: "#D4A853" }}
            >
              {selected.size} selected
            </span>
            <div className="flex-1" />
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-[4px] px-[10px] py-[5px] rounded-[4px] text-[12px] font-inter font-medium transition-all duration-200 hover:opacity-80"
              style={{
                border: "1px solid #3a3330",
                color: "#faf5eb",
              }}
            >
              <Download className="w-3 h-3" />
              Export
            </button>
            <button
              onClick={handleBulkMarkContacted}
              className="flex items-center gap-[4px] px-[10px] py-[5px] rounded-[4px] text-[12px] font-inter font-medium transition-all duration-200 hover:opacity-80"
              style={{
                border: "1px solid #3a3330",
                color: "#4ade80",
              }}
            >
              <CheckCircle className="w-3 h-3" />
              Mark Contacted
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-[4px] px-[10px] py-[5px] rounded-[4px] text-[12px] font-inter font-medium transition-all duration-200 hover:opacity-80"
              style={{
                border: "1px solid #3a3330",
                color: "#ef4444",
              }}
            >
              <Trash2 className="w-3 h-3" />
              Delete
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="flex gap-[20px]">
        <div
          className="flex-1 rounded-[4px] overflow-hidden"
          style={{
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          <table className="w-full">
            <thead>
              <tr style={{ background: "#1a1714" }}>
                <th className="w-[40px] px-[10px] py-[12px]">
                  <input
                    type="checkbox"
                    checked={
                      filteredLeads.length > 0 &&
                      selected.size === filteredLeads.length
                    }
                    onChange={toggleSelectAll}
                    className="rounded cursor-pointer accent-[#D4A853]"
                  />
                </th>
                <th
                  className="text-left px-[10px] py-[12px] text-[12px] font-inter font-semibold uppercase tracking-[0.05em] cursor-pointer select-none"
                  style={{ color: "#8a8070" }}
                  onClick={() => handleSort("name")}
                >
                  <div className="flex items-center gap-1">
                    Name
                    {sortField === "name" && (
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`}
                      />
                    )}
                  </div>
                </th>
                <th
                  className="text-left px-[10px] py-[12px] text-[12px] font-inter font-semibold uppercase tracking-[0.05em]"
                  style={{ color: "#8a8070" }}
                >
                  Phone
                </th>
                <th
                  className="text-left px-[10px] py-[12px] text-[12px] font-inter font-semibold uppercase tracking-[0.05em]"
                  style={{ color: "#8a8070" }}
                >
                  Email
                </th>
                <th
                  className="text-left px-[10px] py-[12px] text-[12px] font-inter font-semibold uppercase tracking-[0.05em] cursor-pointer select-none"
                  style={{ color: "#8a8070" }}
                  onClick={() => handleSort("status")}
                >
                  <div className="flex items-center gap-1">
                    Status
                    {sortField === "status" && (
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`}
                      />
                    )}
                  </div>
                </th>
                <th
                  className="text-left px-[10px] py-[12px] text-[12px] font-inter font-semibold uppercase tracking-[0.05em] cursor-pointer select-none"
                  style={{ color: "#8a8070" }}
                  onClick={() => handleSort("created_at")}
                >
                  <div className="flex items-center gap-1">
                    Date
                    {sortField === "created_at" && (
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`}
                      />
                    )}
                  </div>
                </th>
                <th
                  className="text-right px-[10px] py-[12px] text-[12px] font-inter font-semibold uppercase tracking-[0.05em]"
                  style={{ color: "#8a8070" }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-[40px] text-[14px] font-inter"
                    style={{ color: "#8a8070" }}
                  >
                    No leads found
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead, i) => (
                  <tr
                    key={lead.id}
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      background: i % 2 === 0 ? "#0f0d0a" : "#1a1714",
                      borderBottom: "1px solid #2a2320",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-1px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <td className="px-[10px] py-[10px]">
                      <input
                        type="checkbox"
                        checked={selected.has(lead.id)}
                        onChange={() => toggleSelect(lead.id)}
                        className="rounded cursor-pointer accent-[#D4A853]"
                      />
                    </td>
                    <td
                      className="px-[10px] py-[10px] text-[13px] font-inter font-medium"
                      style={{ color: "#faf5eb" }}
                    >
                      {lead.name}
                    </td>
                    <td
                      className="px-[10px] py-[10px] text-[13px] font-inter"
                      style={{ color: "#8a8070" }}
                    >
                      {lead.phone}
                    </td>
                    <td
                      className="px-[10px] py-[10px] text-[13px] font-inter"
                      style={{ color: "#8a8070" }}
                    >
                      {lead.email}
                    </td>
                    <td className="px-[10px] py-[10px]">
                      <span
                        className="inline-block rounded-[2px] px-[8px] py-[2px] text-[11px] font-inter font-medium uppercase tracking-[0.03em]"
                        style={{
                          color: getStatusColor(lead.status),
                          background: `${getStatusColor(lead.status)}15`,
                          border: `1px solid ${getStatusColor(lead.status)}30`,
                        }}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td
                      className="px-[10px] py-[10px] text-[12px] font-inter"
                      style={{ color: "#8a8070" }}
                    >
                      {format(new Date(lead.created_at), "MMM dd, yyyy HH:mm")}
                    </td>
                    <td className="px-[10px] py-[10px] text-right">
                      <div className="flex items-center justify-end gap-[4px]">
                        <button
                          onClick={() => handleViewLead(lead)}
                          className="p-[5px] rounded-[4px] transition-all duration-200 hover:opacity-80"
                          style={{ color: "#D4A853" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#2a2320";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                          }}
                          title="View conversation"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="p-[5px] rounded-[4px] transition-all duration-200 hover:opacity-80"
                          style={{ color: "#ef4444" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#2a2320";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                          }}
                          title="Delete lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Conversation viewer side panel */}
        <AnimatePresence>
          {viewingLead && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="w-[360px] rounded-[4px] flex flex-col flex-shrink-0"
              style={{
                background: "#1a1714",
                border: "1px solid #2a2320",
                boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
                maxHeight: "calc(100vh - 180px)",
              }}
            >
              {/* Panel header */}
              <div
                className="flex items-center justify-between px-[15px] py-[12px] flex-shrink-0"
                style={{ borderBottom: "1px solid #2a2320" }}
              >
                <div>
                  <h4
                    className="font-playfair text-[16px] font-semibold"
                    style={{ color: "#faf5eb" }}
                  >
                    {viewingLead.name}
                  </h4>
                  <p
                    className="text-[11px] font-inter"
                    style={{ color: "#8a8070" }}
                  >
                    {viewingLead.email} · {viewingLead.phone}
                  </p>
                </div>
                <button
                  onClick={() => setViewingLead(null)}
                  className="w-[24px] h-[24px] rounded-[4px] flex items-center justify-center"
                  style={{ background: "#2a2320" }}
                >
                  <X className="w-3 h-3" style={{ color: "#faf5eb" }} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-[15px] py-[15px] space-y-[12px]">
                {loadingMessages ? (
                  <div className="flex items-center justify-center py-[20px]">
                    <div
                      className="w-6 h-6 border-2 rounded-full animate-spin"
                      style={{
                        borderColor: "#2a2320",
                        borderTopColor: "#D4A853",
                      }}
                    />
                  </div>
                ) : messages.length === 0 ? (
                  <p
                    className="text-center text-[13px] font-inter py-[20px]"
                    style={{ color: "#8a8070" }}
                  >
                    No messages in this conversation
                  </p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className="max-w-[80%] rounded-[4px] px-[10px] py-[8px] text-[12px] font-inter leading-[1.5]"
                        style={{
                          background:
                            msg.role === "user" ? "#D4A853" : "#0f0d0a",
                          color:
                            msg.role === "user" ? "#0f0d0a" : "#faf5eb",
                        }}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
