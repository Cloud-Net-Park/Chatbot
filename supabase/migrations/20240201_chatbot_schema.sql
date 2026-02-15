CREATE TABLE IF NOT EXISTS public.chat_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID NOT NULL REFERENCES public.chat_leads(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'bot')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.knowledge_base (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT DEFAULT 'general',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.chat_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_base ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert on chat_leads" ON public.chat_leads;
CREATE POLICY "Allow public insert on chat_leads"
    ON public.chat_leads FOR INSERT
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public select on chat_leads" ON public.chat_leads;
CREATE POLICY "Allow public select on chat_leads"
    ON public.chat_leads FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Allow authenticated full access on chat_leads" ON public.chat_leads;
CREATE POLICY "Allow authenticated full access on chat_leads"
    ON public.chat_leads FOR ALL
    USING (true);

DROP POLICY IF EXISTS "Allow public insert on chat_messages" ON public.chat_messages;
CREATE POLICY "Allow public insert on chat_messages"
    ON public.chat_messages FOR INSERT
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public select on chat_messages" ON public.chat_messages;
CREATE POLICY "Allow public select on chat_messages"
    ON public.chat_messages FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Allow authenticated full access on chat_messages" ON public.chat_messages;
CREATE POLICY "Allow authenticated full access on chat_messages"
    ON public.chat_messages FOR ALL
    USING (true);

DROP POLICY IF EXISTS "Allow public select on knowledge_base" ON public.knowledge_base;
CREATE POLICY "Allow public select on knowledge_base"
    ON public.knowledge_base FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Allow authenticated full access on knowledge_base" ON public.knowledge_base;
CREATE POLICY "Allow authenticated full access on knowledge_base"
    ON public.knowledge_base FOR ALL
    USING (true);

INSERT INTO public.knowledge_base (question, answer, category) VALUES
('What programs does KPR offer?', 'KPR College of Arts, Science and Research offers a wide range of undergraduate and postgraduate programs including B.Sc, B.Com, BBA, BCA, M.Sc, M.Com, MBA, MCA, and various diploma courses across Arts, Science, Commerce, and Management disciplines.', 'programs'),
('What are the admission requirements?', 'Admission requirements vary by program. For undergraduate programs, you need to have completed 10+2 with relevant subject combinations. For postgraduate programs, a relevant bachelor''s degree is required. Entrance exams and merit-based selection apply for certain programs.', 'admissions'),
('What is the fee structure?', 'Fee structure varies by program and is updated annually. For detailed fee information, please contact our admissions office at admissions@kprcollege.edu or call +91-XXXXXXXXXX. Scholarships and fee concessions are available for meritorious students.', 'fees'),
('What facilities are available on campus?', 'KPR College boasts state-of-the-art facilities including modern classrooms with smart boards, well-equipped science laboratories, a comprehensive library with digital resources, sports complex, gymnasium, cafeteria, hostel accommodation, Wi-Fi campus, auditorium, and dedicated placement cell.', 'facilities'),
('Tell me about placements', 'KPR College has an excellent placement record with top companies visiting campus annually. Our dedicated Training & Placement Cell provides career guidance, interview preparation, and industry exposure. Major recruiters include IT companies, banking sector, and manufacturing industries.', 'placements'),
('What about hostel facilities?', 'KPR College provides separate hostel facilities for boys and girls with modern amenities including furnished rooms, mess facility, 24/7 security, Wi-Fi, recreation room, and laundry services. The hostels are located within the campus for safety and convenience.', 'facilities'),
('How can I contact the college?', 'You can reach KPR College of Arts, Science and Research through: Phone: +91-XXXXXXXXXX, Email: info@kprcollege.edu, Website: www.kprcollege.edu. Our campus is located in Coimbatore, Tamil Nadu. Office hours: Monday to Saturday, 9:00 AM to 5:00 PM.', 'contact'),
('What extracurricular activities are available?', 'KPR College offers a vibrant campus life with numerous clubs and activities including cultural festivals, sports tournaments, technical symposiums, NSS, NCC, literary clubs, music and dance clubs, debate society, and various inter-college competitions throughout the academic year.', 'campus_life'),
('Are scholarships available?', 'Yes, KPR College offers various scholarships including merit-based scholarships, government scholarships (SC/ST/OBC), sports scholarships, and need-based financial aid. Students are encouraged to apply during the admission process. Contact our scholarship cell for detailed eligibility criteria.', 'fees'),
('What is the college timing?', 'Regular college hours are from 9:00 AM to 4:30 PM, Monday through Saturday. Library and lab facilities are available from 8:00 AM to 6:00 PM. Some departments may have extended hours for practical sessions and project work.', 'general')
ON CONFLICT DO NOTHING;

ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_leads;
ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_messages;
