export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-[10px] max-w-[60%]">
      <div
        className="rounded-[4px] px-[15px] py-[10px] flex items-center gap-[5px]"
        style={{
          background: "#1a1714",
          boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
        }}
      >
        <span
          className="bounce-dot-1 inline-block w-[7px] h-[7px] rounded-full"
          style={{ background: "#D4A853" }}
        />
        <span
          className="bounce-dot-2 inline-block w-[7px] h-[7px] rounded-full"
          style={{ background: "#D4A853", opacity: 0.7 }}
        />
        <span
          className="bounce-dot-3 inline-block w-[7px] h-[7px] rounded-full"
          style={{ background: "#D4A853", opacity: 0.5 }}
        />
      </div>
    </div>
  );
}
