import { useState } from 'react';
import { Navigation } from './Navigation';
import { Send, Bot, User, Sparkles, BookOpen, Code, Calculator, Beaker } from 'lucide-react';

const initialMessages = [
  {
    role: 'assistant',
    content: "Hello! I'm your AI tutor. I can help you with Math, Physics, Chemistry, Programming, and more. What would you like to learn today?",
    timestamp: new Date(Date.now() - 120000),
  },
];

const quickPrompts = [
  { icon: Calculator, text: 'Explain calculus derivatives', topic: 'Math' },
  { icon: Beaker, text: 'Chemical bonding concepts', topic: 'Chemistry' },
  { icon: BookOpen, text: "Newton's laws of motion", topic: 'Physics' },
  { icon: Code, text: 'Learn Python basics', topic: 'Programming' },
];

export function AITutorChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: `Great question! Let me help you understand that. ${input.toLowerCase().includes('derivative')
          ? "A derivative represents the rate of change of a function. For example, if f(x) = x², then f'(x) = 2x. This means at any point x, the slope of the tangent line is 2x. Would you like me to explain with more examples?"
          : input.toLowerCase().includes('python')
          ? "Python is a great language to start with! Let's begin with variables and data types. In Python, you don't need to declare variable types explicitly. For example: `name = 'John'` creates a string, and `age = 25` creates an integer. Would you like to see more examples?"
          : "I understand your question. Let me break this down into simpler concepts. First, let's understand the fundamental principles, then we'll work through some examples together. What specific aspect would you like me to focus on?"}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">AI Tutor</h1>
          <p className="text-gray-400">Get instant help from your personal AI tutor</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden flex flex-col h-[calc(100vh-240px)]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message, idx) => (
                <div
                  key={idx}
                  className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    message.role === 'assistant'
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                      : 'bg-white/10'
                  }`}>
                    {message.role === 'assistant' ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                  </div>
                  <div className={`flex-1 ${message.role === 'user' ? 'flex justify-end' : ''}`}>
                    <div className={`inline-block p-4 rounded-2xl max-w-2xl ${
                      message.role === 'assistant'
                        ? 'bg-white/5 border border-white/10'
                        : 'bg-gradient-to-r from-purple-600 to-blue-600'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <span className="text-xs text-gray-400 mt-2 block">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            {messages.length <= 1 && (
              <div className="px-6 pb-4">
                <p className="text-sm text-gray-400 mb-3">Quick start prompts:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickPrompt(prompt.text)}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                        <prompt.icon className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{prompt.text}</div>
                        <div className="text-xs text-gray-400">{prompt.topic}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-6 border-t border-white/10">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors placeholder:text-gray-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Step-by-step explanations</li>
                <li>• Code examples & debugging</li>
                <li>• Interactive problem solving</li>
                <li>• Multi-language support</li>
                <li>• 24/7 availability</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-4">Recent Topics</h3>
              <div className="space-y-2">
                {[
                  { topic: 'Calculus Derivatives', time: '2h ago' },
                  { topic: 'Python Functions', time: '5h ago' },
                  { topic: 'Chemical Equations', time: '1d ago' },
                  { topic: 'Quantum Physics', time: '2d ago' },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    className="w-full p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all"
                  >
                    <div className="text-sm font-medium">{item.topic}</div>
                    <div className="text-xs text-gray-400">{item.time}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-3">Study Subjects</h3>
              <div className="flex flex-wrap gap-2">
                {['Math', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'CS', 'Economics'].map((subject) => (
                  <span
                    key={subject}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-purple-500/20 hover:border-purple-500/30 cursor-pointer transition-all"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
