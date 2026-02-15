import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders, status: 200 });
  }

  try {
    const { message, leadId, conversationHistory } = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: kbEntries } = await supabase
      .from("knowledge_base")
      .select("question, answer, category");

    const knowledgeContext = (kbEntries || [])
      .map((kb: any) => `Q: ${kb.question}\nA: ${kb.answer}`)
      .join("\n\n");

    const collegeInfo = `
You are an intelligent and friendly enquiry chatbot for KPR College of Arts, Science and Research, Coimbatore, Tamil Nadu, India.

Your role is to help prospective students, parents, and visitors with information about the college. You should be warm, professional, and helpful.

Key college information:
- Full name: KPR College of Arts, Science and Research
- Location: Coimbatore, Tamil Nadu, India
- Type: Arts, Science and Research institution
- Programs: Undergraduate (B.Sc, B.Com, BBA, BCA) and Postgraduate (M.Sc, M.Com, MBA, MCA)
- Known for: Academic excellence, modern facilities, strong placements

Knowledge Base:
${knowledgeContext}

Important guidelines:
1. Always be polite, professional, and helpful
2. If you don't know specific details, suggest contacting the admissions office
3. Keep responses concise but informative (2-4 sentences typically)
4. Use the knowledge base entries to answer questions when relevant
5. For follow-up questions, use the conversation context
6. Never make up specific numbers, dates, or facts that aren't in the knowledge base
7. If asked about something unrelated to the college, politely redirect to college-related topics
`;

    const messages = [
      { role: "system", content: collegeInfo },
      ...(conversationHistory || []).map((msg: any) => ({
        role: msg.role === "bot" ? "assistant" : "user",
        content: msg.content,
      })),
      { role: "user", content: message },
    ];

    const lowerMessage = message.toLowerCase();
    let botResponse = "";

    if (kbEntries && kbEntries.length > 0) {
      const keywords: Record<string, string[]> = {
        programs: ["program", "course", "degree", "bsc", "bcom", "bba", "bca", "msc", "mcom", "mba", "mca", "study", "department"],
        admissions: ["admission", "apply", "enroll", "entrance", "eligibility", "requirement", "join"],
        fees: ["fee", "cost", "tuition", "scholarship", "financial", "payment", "concession"],
        facilities: ["facility", "lab", "library", "hostel", "campus", "infrastructure", "wifi", "sport", "gym"],
        placements: ["placement", "job", "career", "recruit", "company", "salary", "hire"],
        contact: ["contact", "phone", "email", "address", "location", "visit", "office", "reach"],
        campus_life: ["club", "event", "festival", "activity", "nss", "ncc", "cultural", "sport", "extracurricular"],
        general: ["timing", "hour", "schedule", "when", "open"],
      };

      let bestMatch = null;
      let bestScore = 0;

      for (const entry of kbEntries) {
        let score = 0;
        const entryCategory = entry.category || "general";
        const categoryKeywords = keywords[entryCategory] || [];
        
        for (const kw of categoryKeywords) {
          if (lowerMessage.includes(kw)) {
            score += 2;
          }
        }

        const questionWords = entry.question.toLowerCase().split(/\s+/);
        for (const word of questionWords) {
          if (word.length > 3 && lowerMessage.includes(word)) {
            score += 1;
          }
        }

        if (score > bestScore) {
          bestScore = score;
          bestMatch = entry;
        }
      }

      if (bestMatch && bestScore >= 2) {
        botResponse = bestMatch.answer;
      }
    }

    if (!botResponse) {
      if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
        botResponse = "Hello! Welcome to KPR College of Arts, Science and Research. I'm here to help you with information about our programs, admissions, facilities, and more. What would you like to know?";
      } else if (lowerMessage.includes("thank")) {
        botResponse = "You're welcome! If you have any more questions about KPR College, feel free to ask. We're always happy to help!";
      } else if (lowerMessage.includes("bye") || lowerMessage.includes("goodbye")) {
        botResponse = "Thank you for your interest in KPR College! If you need any more information, don't hesitate to reach out. Have a wonderful day!";
      } else {
        botResponse = "Thank you for your question! For more specific information about this topic, I'd recommend contacting our admissions office directly at admissions@kprcollege.edu or call our helpline. Is there anything else about KPR College I can help you with? You can ask about our programs, admissions, facilities, placements, or campus life.";
      }
    }

    if (leadId) {
      await supabase.from("chat_messages").insert([
        { lead_id: leadId, role: "user", content: message },
        { lead_id: leadId, role: "bot", content: botResponse },
      ]);
    }

    return new Response(
      JSON.stringify({ response: botResponse }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      }
    );
  }
});
