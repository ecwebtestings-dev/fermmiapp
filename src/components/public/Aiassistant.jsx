import { useEffect, useRef, useState } from "react";
import { Headphones, Plus, X, SendHorizontal } from "lucide-react";
import { sendAIMessage } from "../../api/ai";

const now = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const greeting = () => ({
  id: crypto.randomUUID(),
  role: "ai",
  text: "Welcome to Fermi solutions. How can we help you today?",
  time: now(),
});

const iconButton =
  "grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full bg-[#f7f9fc] text-[#061426] hover:bg-[#e2e8f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087fe5]";

export default function AIAssistant({ name = "Fermi Assistant" }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(() => [greeting()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const endRef = useRef(null);
  const chatRef = useRef(0);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading, open]);

  const addMessage = (role, text) =>
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role, text, time: now() },
    ]);

  const newChat = () => {
    chatRef.current += 1;
    setMessages([greeting()]);
    setInput("");
    setLoading(false);
  };

  const handleSend = async (e) => {
    e.preventDefault();

    const text = input.trim();
    if (!text || loading) return;

    const chat = chatRef.current;

    addMessage("user", text);
    setInput("");
    setLoading(true);

    try {
      const { data } = await sendAIMessage({ message: text });

      const reply = data?.reply ?? data?.response ?? data?.message;

      if (typeof reply !== "string" || !reply.trim()) {
        throw new Error("Unexpected response from assistant.");
      }

      if (chat === chatRef.current) {
        addMessage("ai", reply);
      }
    } catch (error) {
      console.error("Fermi Assistant:", error);

      if (chat === chatRef.current) {
        addMessage("ai", "Response interupted.Please try again");
      }
    } finally {
      if (chat === chatRef.current) {
        setLoading(false);
      }
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open chat"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-full bg-[#087fe5] text-white shadow-lg hover:bg-[#061426] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087fe5]"
      >
        <Headphones size={25} />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={`${name} chat`}
      className="fixed inset-x-2 bottom-0 z-50 flex h-[85dvh] max-h-[700px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[600px] sm:max-h-[90dvh] sm:w-[400px] sm:rounded-3xl"
    >
      <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-gray-300 sm:hidden" />

      <header className="flex items-center gap-2.5 border-b border-[#e2e8f0] px-4 py-3 sm:gap-3 sm:px-5 sm:py-4">
        <div className="grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-full bg-[#087fe5] text-white">
          <Headphones size={22} />
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="text-sm sm:text-base font-bold text-[#061426] truncate">
            {name}
          </h2>
          <p className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Online
          </p>
        </div>

        <button
          type="button"
          onClick={newChat}
          aria-label="New chat"
          className={iconButton}
        >
          <Plus size={20} />
        </button>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close chat"
          className={iconButton}
        >
          <X size={20} />
        </button>
      </header>

      <div
        className="flex-1 space-y-4 sm:space-y-6 overflow-y-auto px-3.5 py-4 sm:px-5 sm:py-6"
        aria-live="polite"
      >
        {messages.map(({ id, role, text, time }) => {
          const isUser = role === "user";

          return (
            <div
              key={id}
              className={`flex items-end gap-2 sm:gap-3 ${isUser ? "justify-end" : ""}`}
            >
              {!isUser && (
                <div className="mb-5 grid h-8 w-8 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-full bg-[#eaf4fd] text-[#087fe5]">
                  <Headphones size={18} />
                </div>
              )}

              <div
                className={`flex max-w-[85%] flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <p
                  className={`whitespace-pre-wrap break-words rounded-2xl sm:rounded-3xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-[13px] sm:text-sm leading-relaxed ${
                    isUser
                      ? "rounded-br-md bg-[#087fe5] font-medium text-white"
                      : "rounded-bl-md bg-[#f7f9fc] text-[#061426]"
                  }`}
                >
                  {text}
                </p>

                <time className="mt-1 px-1.5 text-[10px] sm:text-xs font-medium text-gray-400">
                  {time}
                </time>
              </div>
            </div>
          );
        })}

        {loading && (
          <div
            role="status"
            className="ml-10 sm:ml-[52px] flex w-fit gap-1.5 rounded-3xl bg-[#f7f9fc] px-4 py-3.5 sm:px-5 sm:py-4"
          >
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}ms` }}
                className="h-2 w-2 rounded-full bg-[#087fe5] motion-safe:animate-bounce"
              />
            ))}
          </div>
        )}

        <div ref={endRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="flex items-center gap-2 sm:gap-3 border-t border-[#e2e8f0] px-3 py-3 sm:px-5 sm:py-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a message..."
          aria-label="Message"
          maxLength={2000}
          className="min-w-0 flex-1 rounded-full bg-[#f7f9fc] px-4 py-3 sm:px-5 sm:py-3.5 text-[13px] sm:text-sm text-[#061426] outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#087fe5]"
        />

        <button
          type="submit"
          disabled={!input.trim() || loading}
          aria-label="Send message"
          className="grid h-10 w-10 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-full bg-[#087fe5] text-white hover:bg-[#061426] disabled:opacity-50"
        >
          <SendHorizontal size={19} />
        </button>
      </form>
    </section>
  );
}
