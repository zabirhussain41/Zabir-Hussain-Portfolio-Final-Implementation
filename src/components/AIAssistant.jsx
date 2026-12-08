import { useMemo, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import "./AIAssistant.css";

const starterPrompts = ["What does Zabir do?", "Show me his projects", "How can I contact Zabir?", "Is Zabir available for work?", "What is his Java backend stack?"];
const fallbackAnswer = "I’m having trouble connecting to the AI right now. You can contact Zabir directly at zabirh41@gmail.com or +91 7903786321.";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hi. I’m Zabir’s portfolio assistant. Ask me about his backend skills, projects, contact details or availability." }]);
  const listRef = useRef(null);
  const visibleMessages = useMemo(() => messages.slice(-10), [messages]);
  function scrollDown() { setTimeout(() => { if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight; }, 50); }
  async function ask(question) {
    const clean = question.trim();
    if (!clean || busy) return;
    const nextMessages = [...messages, { role: "user", content: clean }];
    setMessages(nextMessages); setInput(""); setBusy(true); scrollDown();
    try {
      const response = await fetch("/api/ask-zabir", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: nextMessages.map(({ role, content }) => ({ role, content })) }) });
      const data = await response.json();
      if (!response.ok && !data.answer) throw new Error("Assistant request failed");
      setMessages((current) => [...current, { role: "assistant", content: data.answer || fallbackAnswer }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: fallbackAnswer }]);
    } finally { setBusy(false); scrollDown(); }
  }
  function submit(event) { event.preventDefault(); ask(input); }
  return <>
    <button className="ai-launcher" onClick={() => setOpen(true)} aria-label="Open Zabir AI" aria-expanded={open}>
      <span className="ai-orb"><Bot size={18} /></span><span>Ask<strong>Zabir AI</strong></span>
    </button>
    <aside className={`ai-panel ${open ? "open" : ""}`} aria-label="Zabir AI assistant" aria-hidden={!open}>
      <div className="ai-header"><div><p>Portfolio assistant</p><h3>Ask Zabir AI</h3></div><button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={20} /></button></div>
      <div className="ai-messages" ref={listRef} aria-live="polite">
        {visibleMessages.map((message, index) => <div className={`ai-message ${message.role}`} key={`${message.role}-${index}`}>{message.content}</div>)}
        {busy && <div className="ai-message assistant thinking">Thinking...</div>}
      </div>
      <div className="ai-prompts">{starterPrompts.map((prompt) => <button key={prompt} onClick={() => ask(prompt)} disabled={busy}>{prompt}</button>)}</div>
      <form className="ai-form" onSubmit={submit}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Zabir..." aria-label="Ask about Zabir" /><button disabled={busy || !input.trim()} aria-label="Send message"><Send size={16} /></button></form>
    </aside>
  </>;
}
