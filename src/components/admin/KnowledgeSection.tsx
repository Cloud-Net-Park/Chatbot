import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, Save, X, BookOpen } from "lucide-react";
import {
  getKnowledgeBase,
  createKnowledgeEntry,
  updateKnowledgeEntry,
  deleteKnowledgeEntry,
  type KnowledgeBaseEntry,
} from "@/lib/chatbot-api";

const CATEGORIES = [
  "general",
  "programs",
  "admissions",
  "fees",
  "facilities",
  "placements",
  "campus_life",
  "contact",
];

export default function KnowledgeSection() {
  const [entries, setEntries] = useState<KnowledgeBaseEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formQuestion, setFormQuestion] = useState("");
  const [formAnswer, setFormAnswer] = useState("");
  const [formCategory, setFormCategory] = useState("general");

  const loadEntries = useCallback(async () => {
    try {
      const data = await getKnowledgeBase();
      setEntries(data);
    } catch (err) {
      console.error("Error loading knowledge base:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const resetForm = () => {
    setFormQuestion("");
    setFormAnswer("");
    setFormCategory("general");
    setEditingId(null);
    setShowForm(false);
  };

  const handleCreate = async () => {
    if (!formQuestion.trim() || !formAnswer.trim()) return;
    try {
      const entry = await createKnowledgeEntry({
        question: formQuestion,
        answer: formAnswer,
        category: formCategory,
      });
      if (entry) {
        setEntries((prev) => [entry, ...prev]);
      }
      resetForm();
    } catch (err) {
      console.error("Error creating entry:", err);
    }
  };

  const handleStartEdit = (entry: KnowledgeBaseEntry) => {
    setEditingId(entry.id);
    setFormQuestion(entry.question);
    setFormAnswer(entry.answer);
    setFormCategory(entry.category);
    setShowForm(true);
  };

  const handleUpdate = async () => {
    if (!editingId || !formQuestion.trim() || !formAnswer.trim()) return;
    try {
      await updateKnowledgeEntry(editingId, {
        question: formQuestion,
        answer: formAnswer,
        category: formCategory,
      });
      setEntries((prev) =>
        prev.map((e) =>
          e.id === editingId
            ? {
                ...e,
                question: formQuestion,
                answer: formAnswer,
                category: formCategory,
              }
            : e
        )
      );
      resetForm();
    } catch (err) {
      console.error("Error updating entry:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this knowledge base entry?")) return;
    try {
      await deleteKnowledgeEntry(id);
      setEntries((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error("Error deleting entry:", err);
    }
  };

  const getCategoryLabel = (cat: string) =>
    cat.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      general: "#8a8070",
      programs: "#D4A853",
      admissions: "#4ade80",
      fees: "#60a5fa",
      facilities: "#c084fc",
      placements: "#fb923c",
      campus_life: "#f472b6",
      contact: "#22d3ee",
    };
    return colors[cat] || "#8a8070";
  };

  if (loading) {
    return (
      <div className="space-y-[20px]">
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Knowledge Base
        </h1>
        <div className="space-y-[10px]">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-[80px] rounded-[4px] animate-pulse"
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
            Knowledge Base
          </h1>
          <p
            className="text-[14px] font-inter mt-[5px]"
            style={{ color: "#8a8070" }}
          >
            Manage chatbot responses and college information
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-[6px] rounded-[4px] px-[12px] py-[6px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
          style={{
            background: "#D4A853",
            color: "#0f0d0a",
          }}
        >
          <Plus className="w-4 h-4" />
          Add Entry
        </button>
      </div>

      {/* Add/Edit form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="rounded-[4px] p-[20px] space-y-[15px]"
            style={{
              background: "#1a1714",
              border: "1px solid #D4A853",
              boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
            }}
          >
            <div className="flex items-center justify-between">
              <h3
                className="font-playfair text-[18px] font-semibold"
                style={{ color: "#faf5eb" }}
              >
                {editingId ? "Edit Entry" : "New Entry"}
              </h3>
              <button
                onClick={resetForm}
                className="w-[24px] h-[24px] rounded-[4px] flex items-center justify-center"
                style={{ background: "#2a2320" }}
              >
                <X className="w-3 h-3" style={{ color: "#faf5eb" }} />
              </button>
            </div>

            <div className="space-y-[10px]">
              <div>
                <label
                  className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[5px] block"
                  style={{ color: "#8a8070" }}
                >
                  Category
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter outline-none"
                  style={{
                    background: "#0f0d0a",
                    border: "1px solid #3a3330",
                    color: "#faf5eb",
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {getCategoryLabel(cat)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[5px] block"
                  style={{ color: "#8a8070" }}
                >
                  Question Pattern
                </label>
                <input
                  type="text"
                  value={formQuestion}
                  onChange={(e) => setFormQuestion(e.target.value)}
                  placeholder="e.g., What programs does KPR offer?"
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

              <div>
                <label
                  className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[5px] block"
                  style={{ color: "#8a8070" }}
                >
                  Answer
                </label>
                <textarea
                  value={formAnswer}
                  onChange={(e) => setFormAnswer(e.target.value)}
                  placeholder="Enter the chatbot's response..."
                  rows={4}
                  className="w-full rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter outline-none transition-all duration-200 resize-none"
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

            <div className="flex items-center gap-[8px]">
              <button
                onClick={editingId ? handleUpdate : handleCreate}
                className="flex items-center gap-[6px] rounded-[4px] px-[12px] py-[6px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
                style={{
                  background: "#D4A853",
                  color: "#0f0d0a",
                }}
              >
                <Save className="w-4 h-4" />
                {editingId ? "Save Changes" : "Create Entry"}
              </button>
              <button
                onClick={resetForm}
                className="rounded-[4px] px-[12px] py-[6px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
                style={{
                  border: "1px solid #3a3330",
                  color: "#8a8070",
                }}
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Entries list */}
      <div className="space-y-[10px]">
        {entries.length === 0 ? (
          <div
            className="text-center py-[40px] rounded-[4px]"
            style={{ background: "#1a1714", border: "1px solid #2a2320" }}
          >
            <BookOpen
              className="w-8 h-8 mx-auto mb-[10px]"
              style={{ color: "#3a3330" }}
            />
            <p
              className="text-[14px] font-inter"
              style={{ color: "#8a8070" }}
            >
              No knowledge base entries yet
            </p>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-[4px] p-[15px] transition-all duration-200"
              style={{
                background: "#1a1714",
                border: "1px solid #2a2320",
                boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3a3330";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#2a2320";
              }}
            >
              <div className="flex items-start justify-between gap-[10px]">
                <div className="flex-1">
                  <div className="flex items-center gap-[8px] mb-[5px]">
                    <span
                      className="inline-block rounded-[2px] px-[6px] py-[1px] text-[10px] font-inter font-medium uppercase tracking-[0.05em]"
                      style={{
                        color: getCategoryColor(entry.category),
                        background: `${getCategoryColor(entry.category)}15`,
                        border: `1px solid ${getCategoryColor(entry.category)}30`,
                      }}
                    >
                      {getCategoryLabel(entry.category)}
                    </span>
                  </div>
                  <h4
                    className="text-[14px] font-inter font-semibold mb-[5px]"
                    style={{ color: "#faf5eb" }}
                  >
                    {entry.question}
                  </h4>
                  <p
                    className="text-[12px] font-inter leading-[1.5] line-clamp-2"
                    style={{ color: "#8a8070" }}
                  >
                    {entry.answer}
                  </p>
                </div>
                <div className="flex items-center gap-[4px] flex-shrink-0">
                  <button
                    onClick={() => handleStartEdit(entry)}
                    className="p-[5px] rounded-[4px] transition-all duration-200"
                    style={{ color: "#D4A853" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#2a2320";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="p-[5px] rounded-[4px] transition-all duration-200"
                    style={{ color: "#ef4444" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#2a2320";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
