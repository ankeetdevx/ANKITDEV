import { useEffect, useRef, useState } from "react";
import { assistantFaqs, assistantPrompts } from "../data/portfolio";

const starterReply =
  "I am Ankit's AI portfolio assistant. Ask me for a self introduction, interview answer, learning roadmap, or accounting workflow tip.";

function AiAssistant() {
  const [messages, setMessages] = useState([{ role: "bot", text: starterReply }]);
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [assistantSource, setAssistantSource] = useState("smart portfolio mode");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceReady, setVoiceReady] = useState(false);
  const lastReplyRef = useRef(starterReply);

  useEffect(() => {
    setVoiceReady(typeof window !== "undefined" && "speechSynthesis" in window);

    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakReply = (text) => {
    if (!voiceEnabled || !voiceReady || !text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const submitMessage = async (message) => {
    const text = message.trim();
    if (!text || loading) return;

    setMessages((current) => [...current, { role: "user", text }]);
    setValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: text })
      });

      const data = await response.json();

      setMessages((current) => [
        ...current,
        {
          role: "bot",
          text: data.reply || "The assistant is ready, but no response was returned."
        }
      ]);
      lastReplyRef.current = data.reply || "The assistant is ready, but no response was returned.";
      speakReply(lastReplyRef.current);

      setAssistantSource(
        data.source === "openai" ? "OpenAI live response" : "Local smart fallback"
      );
    } catch (_error) {
      setMessages((current) => [
        ...current,
        {
          role: "bot",
          text: "The assistant could not reach the API right now, so this portfolio should be run with the Node server for full AI support."
        }
      ]);
      lastReplyRef.current =
        "The assistant could not reach the API right now, so this portfolio should be run with the Node server for full AI support.";
      speakReply(lastReplyRef.current);
      setAssistantSource("Offline fallback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <article className="assistant-shell">
      <div className="assistant-headline">
        <div className="assistant-title-row">
          <div>
            <p className="eyebrow">Embedded AI assistant</p>
            <h2 className="section-title">A branded AI feature with real API-ready behavior.</h2>
          </div>
          <span className="assistant-status-pill">{assistantSource}</span>
        </div>
        <p className="section-sub">
          This assistant works as a portfolio feature for interview help, project explanations,
          introductions, and accounting support. It can use the OpenAI API when configured and
          falls back gracefully if no key is available.
        </p>
        <div className="assistant-voice-row">
          <button
            className="ghost-btn"
            onClick={() => setVoiceEnabled((current) => !current)}
            type="button"
          >
            {voiceEnabled ? "Voice on" : "Voice off"}
          </button>
          <button
            className="outline-btn"
            onClick={() => speakReply(lastReplyRef.current)}
            type="button"
            disabled={!voiceReady}
          >
            Replay answer
          </button>
        </div>
      </div>

      <div className="assistant-log">
        {messages.map((message, index) => (
          <div className={`assistant-bubble ${message.role}`} key={`${message.role}-${index}`}>
            {message.text}
          </div>
        ))}
        {loading ? <div className="assistant-bubble bot">Thinking through the best response...</div> : null}
      </div>

      <div className="prompt-row">
        {assistantPrompts.map((prompt) => (
          <button className="ghost-btn" key={prompt} onClick={() => submitMessage(prompt)} type="button">
            {prompt}
          </button>
        ))}
        {assistantFaqs.map((prompt) => (
          <button className="ghost-btn" key={prompt} onClick={() => submitMessage(prompt)} type="button">
            {prompt}
          </button>
        ))}
      </div>

      <div className="assistant-action-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              submitMessage(value);
            }
          }}
          placeholder="Ask the assistant something useful"
        />
        <button className="cta-btn" onClick={() => submitMessage(value)} type="button" disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </article>
  );
}

export default AiAssistant;
