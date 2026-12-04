import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Sparkles } from 'lucide-react';

export default function TinyAiBuddy({
  profile,
  projects,
  certifications,
  skills,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState('idle'); // 'idle' | 'happy' | 'thinking'
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const ownerName = profile.fullName?.trim() || 'Kavya';

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hi! I'm ${ownerName}'s Tiny AI Buddy. Ask me anything about her projects, skills, education, or certifications!`,
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const suggestedQuestions = [
    `Tell me about ${ownerName}`,
    'What projects has she built?',
    'What are her technical skills?',
    'How can I contact her?',
  ];

  const handleToggleOpen = () => {
    const next = !isOpen;
    setIsOpen(next);
    setMood(next ? 'happy' : 'idle');
  };

  const sendMessage = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setMood('thinking');

    // Prepare clean public portfolio context (never includes private keys)
    const portfolioContext = {
      profile: {
        fullName: profile.fullName || '',
        headline: profile.headline || '',
        shortIntro: profile.shortIntro || '',
        biography: profile.biography || '',
        education: profile.education || '',
        interests: profile.interests || '',
        email: profile.email || '',
        linkedin: profile.linkedin || '',
        github: profile.github || '',
        hasResume: Boolean(profile.resumeUrl),
      },
      projects: projects.map((p) => ({
        title: p.title,
        description: p.description,
        technologies: p.technologies,
        liveUrl: p.liveUrl,
        githubUrl: p.githubUrl,
      })),
      certifications: certifications.map((c) => ({
        name: c.name,
        issuer: c.issuer,
        issueDate: c.issueDate,
      })),
      skills: skills.map((s) =>
        typeof s === 'string' ? s : `${s.name} (${s.category})`
      ),
    };

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          portfolioContext,
        }),
      });

      if (!response.ok) {
        throw new Error('API unavailable');
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-bot`,
          sender: 'bot',
          text:
            data.reply ||
            "I'm happy to help! Try asking about projects, skills, or contact details.",
        },
      ]);
      setMood('happy');
    } catch {
      // Friendly local fallback if /api/chat is not running yet (e.g., before Vercel deploy)
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-fallback`,
          sender: 'bot',
          text:
            "Hi! My live Gemini connection works once deployed on Vercel with GEMINI_API_KEY configured. Until then, feel free to browse all sections of the portfolio right here!",
        },
      ]);
      setMood('idle');
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="buddy-widget-root">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="buddy-chat-window"
          role="dialog"
          aria-label="Tiny AI Buddy Chat"
        >
          <div className="buddy-chat-header">
            <div className="buddy-header-left">
              <div className="buddy-mini-avatar" aria-hidden="true">
                <span className="mini-eye left"></span>
                <span className="mini-eye right"></span>
                <span className="mini-smile"></span>
              </div>
              <div>
                <h3 className="buddy-chat-title">Tiny AI Buddy</h3>
                <span className="buddy-chat-status">
                  {isTyping ? 'Thinking...' : 'Online & ready to help'}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="buddy-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="buddy-messages-area">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`buddy-msg-row ${
                  msg.sender === 'user' ? 'user' : 'bot'
                }`}
              >
                <div className="buddy-msg-bubble">{msg.text}</div>
              </div>
            ))}

            {isTyping && (
              <div className="buddy-msg-row bot">
                <div className="buddy-msg-bubble typing-bubble">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Prompts */}
          <div className="buddy-suggestions">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                type="button"
                className="buddy-chip"
                onClick={() => sendMessage(q)}
                disabled={isTyping}
              >
                <Sparkles size={11} />
                <span>{q}</span>
              </button>
            ))}
          </div>

          <form className="buddy-input-bar" onSubmit={handleFormSubmit}>
            <input
              type="text"
              placeholder="Ask about projects, skills..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button
              type="submit"
              className="buddy-send-btn"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Cute Companion Launcher */}
      <button
        type="button"
        className={`buddy-launcher mood-${mood}`}
        onClick={handleToggleOpen}
        aria-label={isOpen ? 'Close Tiny AI Buddy' : 'Chat with Tiny AI Buddy'}
        title="Chat with Tiny AI Buddy"
      >
        <div className="buddy-ears" aria-hidden="true">
          <span className="buddy-ear left"></span>
          <span className="buddy-ear right"></span>
        </div>

        <div className="buddy-face" aria-hidden="true">
          <div className="buddy-eyes">
            <span className="buddy-eye left"></span>
            <span className="buddy-eye right"></span>
          </div>
          <div className="buddy-cheeks">
            <span className="buddy-cheek"></span>
            <span className="buddy-cheek"></span>
          </div>
          <div className="buddy-mouth"></div>
        </div>

        {!isOpen && <span className="buddy-tooltip">Ask me!</span>}
      </button>
    </div>
  );
}
