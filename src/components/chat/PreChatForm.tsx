import { useState } from "react";
import { motion } from "framer-motion";
import { User, Phone, Mail, ArrowRight } from "lucide-react";

interface PreChatFormProps {
  onSubmit: (data: { name: string; phone: string; email: string }) => void;
}

export default function PreChatForm({ onSubmit }: PreChatFormProps) {
  const [step, setStep] = useState<"name" | "phone" | "email">("name");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [shakeField, setShakeField] = useState(false);

  const triggerShake = (msg: string) => {
    setError(msg);
    setShakeField(true);
    setTimeout(() => setShakeField(false), 500);
  };

  const handleNext = () => {
    if (step === "name") {
      if (!name.trim()) {
        triggerShake("Please enter your name");
        return;
      }
      setError("");
      setStep("phone");
    } else if (step === "phone") {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
        triggerShake("Please enter a valid 10-digit phone number");
        return;
      }
      setError("");
      setStep("email");
    } else if (step === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        triggerShake("Please enter a valid email address");
        return;
      }
      setError("");
      onSubmit({ name, phone, email });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleNext();
    }
  };

  const renderStepIcon = () => {
    if (step === "name") return <User className="w-5 h-5" style={{ color: "#D4A853" }} />;
    if (step === "phone") return <Phone className="w-5 h-5" style={{ color: "#D4A853" }} />;
    return <Mail className="w-5 h-5" style={{ color: "#D4A853" }} />;
  };

  const renderStepLabel = () => {
    if (step === "name") return "What's your name?";
    if (step === "phone") return `Nice to meet you, ${name}! Your phone number?`;
    return "Almost there! Your email address?";
  };

  const renderStepInput = () => {
    const baseClasses = `w-full rounded-[4px] px-[15px] py-[10px] text-[14px] font-inter outline-none transition-all duration-200 ${shakeField ? "animate-shake" : ""}`;

    if (step === "name") {
      return (
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your full name"
          autoFocus
          className={baseClasses}
          style={{
            background: "#1a1714",
            border: "1px solid #3a3330",
            color: "#faf5eb",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#D4A853";
            e.target.style.boxShadow = "0 0 0 3px rgba(212,168,83,0.15)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#3a3330";
            e.target.style.boxShadow = "none";
          }}
        />
      );
    }
    if (step === "phone") {
      return (
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
          onKeyDown={handleKeyDown}
          placeholder="Enter 10-digit phone number"
          autoFocus
          className={baseClasses}
          style={{
            background: "#1a1714",
            border: "1px solid #3a3330",
            color: "#faf5eb",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#D4A853";
            e.target.style.boxShadow = "0 0 0 3px rgba(212,168,83,0.15)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#3a3330";
            e.target.style.boxShadow = "none";
          }}
        />
      );
    }
    return (
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter your email address"
        autoFocus
        className={baseClasses}
        style={{
          background: "#1a1714",
          border: "1px solid #3a3330",
          color: "#faf5eb",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "#D4A853";
          e.target.style.boxShadow = "0 0 0 3px rgba(212,168,83,0.15)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "#3a3330";
          e.target.style.boxShadow = "none";
        }}
      />
    );
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-[30px]">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-[320px] space-y-[20px]"
      >
        <div className="flex items-center gap-[10px] mb-[10px]">
          {renderStepIcon()}
          <h3
            className="font-playfair text-[16px] font-semibold"
            style={{ color: "#faf5eb" }}
          >
            {renderStepLabel()}
          </h3>
        </div>

        {/* Progress dots */}
        <div className="flex items-center gap-[8px]">
          {["name", "phone", "email"].map((s) => (
            <div
              key={s}
              className="h-[3px] flex-1 rounded-full transition-all duration-200"
              style={{
                background:
                  s === step
                    ? "#D4A853"
                    : ["name", "phone", "email"].indexOf(s) <
                      ["name", "phone", "email"].indexOf(step)
                    ? "#D4A853"
                    : "#3a3330",
              }}
            />
          ))}
        </div>

        {renderStepInput()}

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[12px] font-inter"
            style={{ color: "#ef4444" }}
          >
            {error}
          </motion.p>
        )}

        <button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-[8px] rounded-[4px] px-[15px] py-[10px] text-[14px] font-inter font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "#D4A853",
            color: "#0f0d0a",
          }}
        >
          {step === "email" ? "Start Chat" : "Continue"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
