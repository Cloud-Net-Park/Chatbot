import { supabase } from "../../supabase/supabase";

export interface ChatLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  lead_id: string;
  role: "user" | "bot";
  content: string;
  created_at: string;
}

export interface KnowledgeBaseEntry {
  id: string;
  question: string;
  answer: string;
  category: string;
  created_at: string;
  updated_at: string;
}

// Leads
export async function createLead(lead: {
  name: string;
  phone: string;
  email: string;
}): Promise<ChatLead | null> {
  const { data, error } = await supabase
    .from("chat_leads")
    .insert(lead)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getLeads(): Promise<ChatLead[]> {
  const { data, error } = await supabase
    .from("chat_leads")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function deleteLead(id: string): Promise<void> {
  const { error } = await supabase.from("chat_leads").delete().eq("id", id);
  if (error) throw error;
}

export async function deleteLeads(ids: string[]): Promise<void> {
  const { error } = await supabase.from("chat_leads").delete().in("id", ids);
  if (error) throw error;
}

export async function updateLeadStatus(
  id: string,
  status: string
): Promise<void> {
  const { error } = await supabase
    .from("chat_leads")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

export async function updateLeadsStatus(
  ids: string[],
  status: string
): Promise<void> {
  const { error } = await supabase
    .from("chat_leads")
    .update({ status, updated_at: new Date().toISOString() })
    .in("id", ids);
  if (error) throw error;
}

// Messages
export async function getMessages(leadId: string): Promise<ChatMessage[]> {
  const { data, error } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data || [];
}

// Knowledge Base
export async function getKnowledgeBase(): Promise<KnowledgeBaseEntry[]> {
  const { data, error } = await supabase
    .from("knowledge_base")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createKnowledgeEntry(entry: {
  question: string;
  answer: string;
  category: string;
}): Promise<KnowledgeBaseEntry | null> {
  const { data, error } = await supabase
    .from("knowledge_base")
    .insert(entry)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateKnowledgeEntry(
  id: string,
  entry: { question: string; answer: string; category: string }
): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base")
    .update({ ...entry, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteKnowledgeEntry(id: string): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base")
    .delete()
    .eq("id", id);
  if (error) throw error;
}

// Chat bot
export async function sendChatMessage(
  message: string,
  leadId: string,
  conversationHistory: { role: string; content: string }[]
): Promise<string> {
  const { data, error } = await supabase.functions.invoke(
    "supabase-functions-chat-bot",
    {
      body: { message, leadId, conversationHistory },
    }
  );
  if (error) throw error;
  return data.response;
}

// Stats
export async function getDashboardStats() {
  const { data: leads, error: leadsError } = await supabase
    .from("chat_leads")
    .select("*");
  if (leadsError) throw leadsError;

  const { data: messages, error: msgError } = await supabase
    .from("chat_messages")
    .select("*");
  if (msgError) throw msgError;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalConversations = leads?.length || 0;
  const newLeadsToday =
    leads?.filter((l) => new Date(l.created_at) >= today).length || 0;

  const botMessages =
    messages?.filter((m) => m.role === "bot").length || 0;
  const userMessages =
    messages?.filter((m) => m.role === "user").length || 0;
  const responseRate =
    userMessages > 0 ? Math.round((botMessages / userMessages) * 100) : 0;

  // Count questions by frequency
  const questionCounts: Record<string, number> = {};
  messages
    ?.filter((m) => m.role === "user")
    .forEach((m) => {
      const lower = m.content.toLowerCase();
      if (lower.includes("program") || lower.includes("course"))
        questionCounts["Programs"] = (questionCounts["Programs"] || 0) + 1;
      else if (lower.includes("admission") || lower.includes("apply"))
        questionCounts["Admissions"] =
          (questionCounts["Admissions"] || 0) + 1;
      else if (lower.includes("fee") || lower.includes("cost"))
        questionCounts["Fees"] = (questionCounts["Fees"] || 0) + 1;
      else if (lower.includes("placement") || lower.includes("job"))
        questionCounts["Placements"] =
          (questionCounts["Placements"] || 0) + 1;
      else if (lower.includes("facility") || lower.includes("hostel"))
        questionCounts["Facilities"] =
          (questionCounts["Facilities"] || 0) + 1;
      else
        questionCounts["General"] = (questionCounts["General"] || 0) + 1;
    });

  const topQuestions = Object.entries(questionCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([topic, count]) => ({ topic, count }));

  return {
    totalConversations,
    newLeadsToday,
    responseRate: Math.min(responseRate, 100),
    topQuestions,
    totalMessages: messages?.length || 0,
  };
}
