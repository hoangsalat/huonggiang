import React, { useEffect, useRef, useState } from 'react';
import { Compass, RotateCcw, Send } from 'lucide-react';
import { generateAdvisorResponse, StudentProfile } from './data/careerDomains';

interface ChatMessage {
  id: string;
  role: 'user' | 'advisor';
  text: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'advisor',
  text: 'Chào bạn, mình là cố vấn hướng nghiệp. Bạn có thể điền vài thông tin bên trái rồi nhấn **“Tư vấn ngay”**, hoặc nhắn trực tiếp điều bạn đang băn khoăn vào ô bên dưới nhé.',
};

const RESET_MESSAGE: ChatMessage = {
  id: 'reset',
  role: 'advisor',
  text: 'Cuộc trò chuyện đã được làm mới. Bạn có thể cập nhật thông tin bên trái hoặc nhắn điều bạn đang quan tâm nhé.',
};

function renderInlineFormatting(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*.*?\*\*|\*[^*]+?\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function MessageContent({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2.5">
      {blocks.map((block, blockIdx) => {
        const lines = block.split('\n');
        return (
          <p key={blockIdx} className="leading-relaxed">
            {lines.map((line, lineIdx) => (
              <React.Fragment key={lineIdx}>
                {renderInlineFormatting(line)}
                {lineIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export default function App() {
  const [subjects, setSubjects] = useState('');
  const [interests, setInterests] = useState('');
  const [skills, setSkills] = useState('');
  const [wishes, setWishes] = useState('');
  const [validationError, setValidationError] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const profileRef = useRef<StudentProfile>({
    subjects: '',
    interests: '',
    skills: '',
    wishes: '',
  });
  const askedQuestionsRef = useRef<Set<string>>(new Set());
  const chatBoxRef = useRef<HTMLDivElement>(null);
  const chatTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTo({
        top: chatBoxRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  const sendInteraction = (
    displayMessage: string,
    rawTextForAnalysis: string,
    isFromForm = false
  ) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: displayMessage,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateAdvisorResponse(
        rawTextForAnalysis,
        profileRef.current,
        askedQuestionsRef.current,
        isFromForm
      );
      const advisorMsg: ChatMessage = {
        id: `advisor-${Date.now()}`,
        role: 'advisor',
        text: replyText,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, advisorMsg]);
      chatTextareaRef.current?.focus();
    }, 450);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = subjects.trim();
    const i = interests.trim();
    const sk = skills.trim();
    const w = wishes.trim();

    if (!s && !i && !sk && !w) {
      setValidationError(true);
      return;
    }

    setValidationError(false);
    profileRef.current = { subjects: s, interests: i, skills: sk, wishes: w };
    askedQuestionsRef.current.clear();

    const summaryParts: string[] = [];
    if (s) summaryParts.push(`- Môn học mạnh: ${s}`);
    if (i) summaryParts.push(`- Sở thích: ${i}`);
    if (sk) summaryParts.push(`- Kỹ năng: ${sk}`);
    if (w) summaryParts.push(`- Mong muốn: ${w}`);

    sendInteraction(summaryParts.join('\n'), `${s} ${i} ${sk} ${w}`, true);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed || isTyping) return;

    setChatInput('');
    if (chatTextareaRef.current) {
      chatTextareaRef.current.style.height = 'auto';
    }
    sendInteraction(trimmed, trimmed, false);
  };

  const handleChatInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setChatInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`;
  };

  const handleChatKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSubmit(e);
    }
  };

  const handleReset = () => {
    askedQuestionsRef.current.clear();
    setMessages([{ ...RESET_MESSAGE, id: `reset-${Date.now()}` }]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-ink flex items-center justify-center p-4 sm:p-6">
      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Cột trái: Thông tin của bạn */}
        <section className="lg:col-span-5 bg-white border border-leaf-border rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-xl font-bold text-leaf-dark border-b border-leaf-border pb-3.5 mb-5">
              Thông Tin Của Bạn
            </h1>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="subjectsInput"
                  className="block text-[15px] font-semibold text-ink mb-1.5"
                >
                  Môn học mạnh
                </label>
                <input
                  type="text"
                  id="subjectsInput"
                  value={subjects}
                  onChange={(e) => setSubjects(e.target.value)}
                  placeholder="Ví dụ: Toán, Tin học, Tiếng Anh, Ngữ văn..."
                  className="w-full rounded-xl bg-leaf-soft/60 border border-leaf-border px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate-400 focus:outline-none focus:border-leaf focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="interestsInput"
                  className="block text-[15px] font-semibold text-ink mb-1.5"
                >
                  Sở thích
                </label>
                <input
                  type="text"
                  id="interestsInput"
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="Ví dụ: Vẽ, lập trình, đọc sách, kinh doanh..."
                  className="w-full rounded-xl bg-leaf-soft/60 border border-leaf-border px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate-400 focus:outline-none focus:border-leaf focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="skillsInput"
                  className="block text-[15px] font-semibold text-ink mb-1.5"
                >
                  Kỹ năng
                </label>
                <input
                  type="text"
                  id="skillsInput"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="Ví dụ: Giao tiếp, tư duy logic, làm việc nhóm..."
                  className="w-full rounded-xl bg-leaf-soft/60 border border-leaf-border px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate-400 focus:outline-none focus:border-leaf focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="wishesInput"
                  className="block text-[15px] font-semibold text-ink mb-1.5"
                >
                  Mong muốn
                </label>
                <textarea
                  id="wishesInput"
                  rows={3}
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  placeholder="Ví dụ: Học phí vừa phải, trường ở TP.HCM/Hà Nội, dễ xin việc..."
                  className="w-full rounded-xl bg-leaf-soft/60 border border-leaf-border px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate-400 focus:outline-none focus:border-leaf focus:bg-white transition-colors resize-none leading-relaxed"
                />
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="rounded-xl bg-leaf-soft border border-leaf px-3.5 py-2.5 text-sm text-leaf-dark"
                >
                  Bạn vui lòng điền ít nhất một thông tin ở trên để mình có cơ sở tư vấn nhé.
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-xl bg-leaf hover:bg-leaf-dark active:scale-[0.99] text-white font-semibold text-[15px] py-2.5 px-5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                >
                  Tư vấn ngay
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Cột phải: Khung trò chuyện */}
        <section className="lg:col-span-7 bg-white border border-leaf-border rounded-2xl flex flex-col h-[560px] sm:h-[600px] overflow-hidden">
          {/* Tiêu đề khung trò chuyện */}
          <header className="px-5 py-3.5 bg-leaf-soft border-b border-leaf-border flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-leaf text-white flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-leaf-dark whitespace-nowrap truncate">
                Hướng Nghiệp
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 min-h-[38px] rounded-xl bg-white hover:bg-leaf-soft text-leaf-dark border border-leaf-border px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Làm mới
            </button>
          </header>

          {/* Danh sách tin nhắn */}
          <div
            ref={chatBoxRef}
            className="flex-1 overflow-y-auto p-5 space-y-4 bg-white"
          >
            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] bg-leaf text-white rounded-2xl rounded-tr-sm px-4 py-3 text-[15px]">
                    <MessageContent text={msg.text} />
                  </div>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="flex items-start gap-3 max-w-[92%]"
                >
                  <div className="w-8 h-8 rounded-full bg-leaf-soft border border-leaf-border text-leaf-dark font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    HN
                  </div>
                  <div className="bg-leaf-soft border border-leaf-border rounded-2xl rounded-tl-sm px-4 py-3 text-[15px] text-ink">
                    <MessageContent text={msg.text} />
                  </div>
                </div>
              )
            )}

            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-leaf-soft border border-leaf-border text-leaf-dark font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  HN
                </div>
                <div className="bg-leaf-soft border border-leaf-border rounded-2xl rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5">
                  <span className="dot-flashing w-1.5 h-1.5 rounded-full bg-leaf" />
                  <span className="dot-flashing w-1.5 h-1.5 rounded-full bg-leaf" />
                  <span className="dot-flashing w-1.5 h-1.5 rounded-full bg-leaf" />
                </div>
              </div>
            )}
          </div>

          {/* Ô nhập tin nhắn */}
          <form
            onSubmit={handleChatSubmit}
            className="p-4 bg-leaf-soft/60 border-t border-leaf-border flex items-end gap-3"
          >
            <textarea
              ref={chatTextareaRef}
              rows={1}
              value={chatInput}
              onChange={handleChatInputChange}
              onKeyDown={handleChatKeyDown}
              placeholder="Nhập câu hỏi của bạn..."
              className="flex-1 rounded-xl bg-white border border-leaf-border px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate-400 focus:outline-none focus:border-leaf resize-none max-h-24 leading-relaxed"
            />
            <button
              type="submit"
              disabled={isTyping || !chatInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-leaf hover:bg-leaf-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-[15px] px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              Gửi
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
