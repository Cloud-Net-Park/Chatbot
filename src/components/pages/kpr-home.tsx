import { Link } from "react-router-dom";
import { useAuth } from "../../../supabase/auth";
import ChatWidget from "@/components/chat/ChatWidget";
import {
  GraduationCap,
  BookOpen,
  Building2,
  Users,
  Award,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen" style={{ background: "#0f0d0a", color: "#faf5eb" }}>
      {/* Navigation */}
      <header
        className="fixed top-0 z-40 w-full backdrop-blur-md"
        style={{
          background: "rgba(15,13,10,0.9)",
          borderBottom: "1px solid #2a2320",
        }}
      >
        <div className="max-w-[1200px] mx-auto flex h-[56px] items-center justify-between px-[20px]">
          <Link to="/" className="flex items-center gap-[10px]">
            <div
              className="w-[32px] h-[32px] rounded-full flex items-center justify-center"
              style={{ background: "#D4A853" }}
            >
              <span
                className="font-playfair text-[13px] font-bold"
                style={{ color: "#0f0d0a" }}
              >
                K
              </span>
            </div>
            <span
              className="font-playfair text-[18px] font-bold"
              style={{ color: "#faf5eb" }}
            >
              KPR College
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-[24px]">
            <a
              href="#programs"
              className="text-[13px] font-inter transition-colors duration-200"
              style={{ color: "#8a8070" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4A853")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8a8070")}
            >
              Programs
            </a>
            <a
              href="#about"
              className="text-[13px] font-inter transition-colors duration-200"
              style={{ color: "#8a8070" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4A853")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8a8070")}
            >
              About
            </a>
            <a
              href="#facilities"
              className="text-[13px] font-inter transition-colors duration-200"
              style={{ color: "#8a8070" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4A853")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8a8070")}
            >
              Facilities
            </a>
            <a
              href="#contact"
              className="text-[13px] font-inter transition-colors duration-200"
              style={{ color: "#8a8070" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4A853")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8a8070")}
            >
              Contact
            </a>
            {user ? (
              <Link
                to="/dashboard"
                className="rounded-[4px] px-[14px] py-[6px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
                style={{ background: "#D4A853", color: "#0f0d0a" }}
              >
                Admin Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-[4px] px-[14px] py-[6px] text-[13px] font-inter font-medium transition-all duration-200 hover:opacity-80"
                style={{ background: "#D4A853", color: "#0f0d0a" }}
              >
                Admin Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-[140px] pb-[80px] text-center px-[20px]">
        <div className="max-w-[800px] mx-auto">
          <span
            className="inline-block rounded-[4px] px-[12px] py-[4px] text-[11px] font-inter font-medium uppercase tracking-[0.05em] mb-[20px]"
            style={{
              background: "rgba(212,168,83,0.1)",
              color: "#D4A853",
              border: "1px solid rgba(212,168,83,0.2)",
            }}
          >
            Admissions Open 2025
          </span>
          <h1
            className="font-playfair text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight mb-[20px]"
            style={{ color: "#faf5eb" }}
          >
            KPR College of Arts,{" "}
            <span style={{ color: "#D4A853" }}>Science & Research</span>
          </h1>
          <p
            className="text-[18px] font-inter leading-[1.6] max-w-[600px] mx-auto mb-[30px]"
            style={{ color: "#8a8070" }}
          >
            Empowering students with quality education, modern facilities, and
            industry-ready skills. Begin your journey to excellence.
          </p>
          <div className="flex items-center justify-center gap-[12px]">
            <a
              href="#programs"
              className="rounded-[4px] px-[20px] py-[10px] text-[14px] font-inter font-medium transition-all duration-200 hover:opacity-80 active:scale-[0.98] flex items-center gap-[6px]"
              style={{ background: "#D4A853", color: "#0f0d0a" }}
            >
              Explore Programs <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="rounded-[4px] px-[20px] py-[10px] text-[14px] font-inter font-medium transition-all duration-200 hover:opacity-80"
              style={{
                border: "1px solid #3a3330",
                color: "#faf5eb",
              }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section
        className="py-[30px] px-[20px]"
        style={{ borderTop: "1px solid #2a2320", borderBottom: "1px solid #2a2320" }}
      >
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-[20px] text-center">
          {[
            { value: "25+", label: "Programs" },
            { value: "5000+", label: "Students" },
            { value: "95%", label: "Placement Rate" },
            { value: "50+", label: "Recruiters" },
          ].map((stat) => (
            <div key={stat.label}>
              <span
                className="font-playfair text-[32px] font-bold block"
                style={{ color: "#D4A853" }}
              >
                {stat.value}
              </span>
              <span
                className="text-[12px] font-inter uppercase tracking-[0.05em]"
                style={{ color: "#8a8070" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-[80px] px-[20px]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-[40px]">
            <span
              className="text-[11px] font-inter font-medium uppercase tracking-[0.05em]"
              style={{ color: "#D4A853" }}
            >
              Academic Excellence
            </span>
            <h2
              className="font-playfair text-[36px] font-bold mt-[8px]"
              style={{ color: "#faf5eb" }}
            >
              Our Programs
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
            {[
              {
                icon: GraduationCap,
                title: "B.Sc Programs",
                desc: "Mathematics, Physics, Chemistry, Computer Science, and more",
              },
              {
                icon: BookOpen,
                title: "B.Com & BBA",
                desc: "Commerce, Business Administration, and Accounting programs",
              },
              {
                icon: Building2,
                title: "BCA & MCA",
                desc: "Computer Applications with industry-oriented curriculum",
              },
              {
                icon: Award,
                title: "M.Sc Programs",
                desc: "Advanced studies in Mathematics, Physics, Chemistry",
              },
              {
                icon: Users,
                title: "MBA",
                desc: "Master of Business Administration with specializations",
              },
              {
                icon: GraduationCap,
                title: "M.Com",
                desc: "Master of Commerce with research opportunities",
              },
            ].map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.title}
                  className="rounded-[4px] p-[20px] transition-all duration-200"
                  style={{
                    background: "#1a1714",
                    border: "1px solid #2a2320",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#D4A853";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#2a2320";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon
                    className="w-[24px] h-[24px] mb-[12px]"
                    style={{ color: "#D4A853" }}
                  />
                  <h3
                    className="font-playfair text-[18px] font-semibold mb-[6px]"
                    style={{ color: "#faf5eb" }}
                  >
                    {prog.title}
                  </h3>
                  <p
                    className="text-[13px] font-inter leading-[1.5]"
                    style={{ color: "#8a8070" }}
                  >
                    {prog.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-[80px] px-[20px]"
        style={{ background: "#1a1714" }}
      >
        <div className="max-w-[1000px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] items-center">
            <div>
              <span
                className="text-[11px] font-inter font-medium uppercase tracking-[0.05em]"
                style={{ color: "#D4A853" }}
              >
                About Us
              </span>
              <h2
                className="font-playfair text-[36px] font-bold mt-[8px] mb-[15px]"
                style={{ color: "#faf5eb" }}
              >
                Shaping Futures Since Establishment
              </h2>
              <p
                className="text-[14px] font-inter leading-[1.7] mb-[15px]"
                style={{ color: "#8a8070" }}
              >
                KPR College of Arts, Science and Research is a premier
                educational institution located in Coimbatore, Tamil Nadu. We
                are committed to providing quality education that prepares
                students for successful careers and meaningful contributions
                to society.
              </p>
              <p
                className="text-[14px] font-inter leading-[1.7]"
                style={{ color: "#8a8070" }}
              >
                Our campus features modern classrooms, well-equipped
                laboratories, a comprehensive library, and state-of-the-art
                facilities to ensure an enriching learning experience.
              </p>
            </div>
            <div
              className="rounded-[4px] overflow-hidden"
              style={{
                boxShadow: "0 4px 14px rgba(40,30,20,0.15)",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80"
                alt="College campus"
                className="w-full h-[300px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-[80px] px-[20px]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-[40px]">
            <span
              className="text-[11px] font-inter font-medium uppercase tracking-[0.05em]"
              style={{ color: "#D4A853" }}
            >
              World-Class
            </span>
            <h2
              className="font-playfair text-[36px] font-bold mt-[8px]"
              style={{ color: "#faf5eb" }}
            >
              Campus Facilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[15px]">
            {[
              "Smart Classrooms",
              "Science Laboratories",
              "Digital Library",
              "Sports Complex",
              "Wi-Fi Campus",
              "Hostel Facility",
              "Cafeteria",
              "Placement Cell",
            ].map((facility) => (
              <div
                key={facility}
                className="rounded-[4px] p-[15px] text-center transition-all duration-200"
                style={{
                  background: "#1a1714",
                  border: "1px solid #2a2320",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#D4A853";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#2a2320";
                }}
              >
                <span
                  className="text-[13px] font-inter font-medium"
                  style={{ color: "#faf5eb" }}
                >
                  {facility}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section
        className="py-[60px] px-[20px]"
        style={{ background: "#1a1714" }}
      >
        <div className="max-w-[700px] mx-auto text-center">
          <blockquote
            className="font-playfair text-[22px] italic leading-[1.6] mb-[20px]"
            style={{ color: "#faf5eb" }}
          >
            "KPR College transformed my career. The faculty, facilities, and
            placement support are world-class. I'm grateful for every moment
            spent on this campus."
          </blockquote>
          <div className="flex items-center justify-center gap-[10px]">
            <div
              className="w-[36px] h-[36px] rounded-full flex items-center justify-center"
              style={{ background: "#2a2320" }}
            >
              <span className="font-inter text-[14px] font-bold" style={{ color: "#D4A853" }}>
                P
              </span>
            </div>
            <div className="text-left">
              <p
                className="text-[13px] font-inter font-semibold"
                style={{ color: "#faf5eb" }}
              >
                Priya Ramesh
              </p>
              <p
                className="text-[11px] font-inter"
                style={{ color: "#8a8070" }}
              >
                Alumna, B.Sc Computer Science 2023
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-[80px] px-[20px]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-[40px]">
            <span
              className="text-[11px] font-inter font-medium uppercase tracking-[0.05em]"
              style={{ color: "#D4A853" }}
            >
              Get in Touch
            </span>
            <h2
              className="font-playfair text-[36px] font-bold mt-[8px]"
              style={{ color: "#faf5eb" }}
            >
              Contact Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
            {[
              {
                icon: MapPin,
                label: "Address",
                value: "Coimbatore, Tamil Nadu, India",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91-XXXXXXXXXX",
              },
              {
                icon: Mail,
                label: "Email",
                value: "info@kprcollege.edu",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-[4px] p-[20px] text-center transition-all duration-200"
                  style={{
                    background: "#1a1714",
                    border: "1px solid #2a2320",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
                  }}
                >
                  <Icon
                    className="w-[24px] h-[24px] mx-auto mb-[10px]"
                    style={{ color: "#D4A853" }}
                  />
                  <h4
                    className="text-[12px] font-inter font-medium uppercase tracking-[0.05em] mb-[4px]"
                    style={{ color: "#8a8070" }}
                  >
                    {item.label}
                  </h4>
                  <p
                    className="text-[14px] font-inter"
                    style={{ color: "#faf5eb" }}
                  >
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-[30px] px-[20px] text-center"
        style={{ borderTop: "1px solid #2a2320" }}
      >
        <p
          className="text-[12px] font-inter"
          style={{ color: "#5a5040" }}
        >
          © 2025 KPR College of Arts, Science and Research. All rights
          reserved.
        </p>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
