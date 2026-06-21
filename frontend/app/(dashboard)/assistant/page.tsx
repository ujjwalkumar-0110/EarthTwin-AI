"use client";

import { Send, Bot, User, Sparkles, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function AssistantPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am EarthTwin AI. I can help you analyze sustainability metrics, generate reports, and provide resource optimization recommendations. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    
    // Mock AI Response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `I've analyzed the recent data regarding "${input}". Based on the predictive models, reducing HVAC usage by 12% in the Engineering block between 2PM and 5PM can save approximately 450 kWh this week, positively impacting SDG 13 (Climate Action).` 
      }]);
    }, 1000);
    
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4 border border-primary/20 shadow-[0_0_20px_rgba(0,230,118,0.2)]">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Sustainability AI Assistant</h2>
        <p className="text-muted-foreground">Powered by IBM Granite and RAG</p>
      </div>

      <div className="flex-1 bg-card/30 border border-border/50 rounded-2xl flex flex-col overflow-hidden shadow-xl">
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-background border border-border/50 rounded-tl-sm text-white'}`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
              {msg.role === 'user' && (
                <div className="h-8 w-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                  <User className="h-5 w-5 text-zinc-300" />
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="p-4 bg-background border-t border-border/50">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about energy optimization, carbon footprint, or SDG goals..." 
              className="w-full bg-card border border-border/50 rounded-full pl-6 pr-14 py-4 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-zinc-500"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 h-10 w-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
            >
              <Send className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            <button className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 border border-border/50 rounded-full px-3 py-1 bg-card/50">
              Generate monthly report
            </button>
            <button className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 border border-border/50 rounded-full px-3 py-1 bg-card/50">
              Explain current AI predictions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
