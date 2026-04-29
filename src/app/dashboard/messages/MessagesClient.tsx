"use client";

import { useState, useRef, useEffect } from "react";
import { Hash, Plus, Sparkles, CheckCircle2, Bold, Italic, Link as LinkIcon, List, Smile, AtSign, Paperclip, Send, Loader2, MessageCircle } from "lucide-react";

// Mock Data
const initialChannels = [
  { id: "general", name: "general", unread: false },
  { id: "marketing-launch", name: "marketing-launch", unread: true },
  { id: "backend-dev", name: "backend-dev", unread: false },
];

const initialDMs = [
  { id: "sarah", name: "Sarah Jenkins", avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0d9488&color=fff", status: "online" },
  { id: "mike", name: "Mike Ross", avatar: null, initials: "MK", status: "offline" },
];

type Message = {
  id: string;
  senderName: string;
  senderAvatar?: string | null;
  senderInitials?: string;
  timestamp: string;
  content: string;
  hasTaskPill?: string;
  isAiSummary?: boolean;
};

const initialMessages: Record<string, Message[]> = {
  "marketing-launch": [
    {
      id: "m1",
      isAiSummary: true,
      senderName: "AI Summary",
      timestamp: "",
      content: "The team finalized the landing page copy and is currently waiting for design assets from Mike. Launch date confirmed for next Tuesday.",
    },
    {
      id: "m2",
      senderName: "Anna Chen",
      senderAvatar: "https://ui-avatars.com/api/?name=Anna+Chen&background=ea580c&color=fff",
      timestamp: "10:24 AM",
      content: "Hey team, the draft for the landing page copy is ready for review. I've incorporated the feedback from yesterday's sync.",
    },
    {
      id: "m3",
      senderName: "Mike Ross",
      senderInitials: "MK",
      timestamp: "10:30 AM",
      content: "Looks solid. I'll need about 2 more hours to finish exporting the final SVGs to go with this. @Sarah can you confirm the launch date is still next Tuesday?",
      hasTaskPill: "Export SVGs (Mike)"
    },
    {
      id: "m4",
      senderName: "Sarah Jenkins",
      senderAvatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0d9488&color=fff",
      timestamp: "10:35 AM",
      content: "Yes, confirmed for Tuesday 9AM EST. Thanks everyone!",
    }
  ],
  "general": [
    {
      id: "m5",
      senderName: "Anna Chen",
      senderAvatar: "https://ui-avatars.com/api/?name=Anna+Chen&background=ea580c&color=fff",
      timestamp: "09:00 AM",
      content: "Good morning everyone! Welcome to the new week.",
    }
  ]
};

export function MessagesClient({ initialUser }: { initialUser: { name: string; avatar: string | null; initials: string } }) {
  const [activeChat, setActiveChat] = useState("marketing-launch");
  const [chatMessages, setChatMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isDrafting, setIsDrafting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, activeChat]);

  const activeMessages = chatMessages[activeChat] || [];
  const isChannel = initialChannels.some(c => c.id === activeChat);
  const activeChatInfo = isChannel 
    ? initialChannels.find(c => c.id === activeChat)
    : initialDMs.find(d => d.id === activeChat);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderName: initialUser.name,
      senderAvatar: initialUser.avatar,
      senderInitials: initialUser.initials,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: inputValue.trim(),
    };

    setChatMessages(prev => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), newMessage]
    }));
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleAiDraft = () => {
    setIsDrafting(true);
    setTimeout(() => {
      setInputValue("Based on the latest updates, I've reviewed the staging link and everything looks good to go. The SVGs are loading perfectly. I'll prepare the final launch sequence checklist for Tuesday morning.");
      setIsDrafting(false);
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col md:flex-row bg-white">
      {/* Secondary Sidebar */}
      <div className="w-[260px] border-r border-slate-200 bg-[#f8fafc] flex flex-col shrink-0">
        <div className="flex-1 overflow-y-auto py-6 px-4">
          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-[13px] font-semibold text-slate-500 tracking-wide">Channels</h3>
            <button className="text-slate-400 hover:text-slate-600"><Plus className="w-4 h-4" /></button>
          </div>
          <div className="space-y-1 mb-8">
            {initialChannels.map(channel => (
              <button 
                key={channel.id}
                onClick={() => setActiveChat(channel.id)}
                className={`w-full flex items-center justify-between px-2 py-2 rounded-lg text-[14px] font-medium transition-colors ${
                  activeChat === channel.id 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Hash className={`w-4 h-4 ${activeChat === channel.id ? "text-indigo-500" : "text-slate-400"}`} />
                  {channel.name}
                </div>
                {channel.unread && activeChat !== channel.id && (
                  <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-[13px] font-semibold text-slate-500 tracking-wide">Direct Messages</h3>
            <button className="text-slate-400 hover:text-slate-600"><Plus className="w-4 h-4" /></button>
          </div>
          <div className="space-y-1">
            {initialDMs.map(dm => (
              <button 
                key={dm.id}
                onClick={() => setActiveChat(dm.id)}
                className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-[14px] font-medium transition-colors ${
                  activeChat === dm.id 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="relative shrink-0">
                  {dm.avatar ? (
                    <img src={dm.avatar} alt={dm.name} className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold">{dm.initials}</div>
                  )}
                  {dm.status === "online" && (
                    <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-white"></div>
                  )}
                </div>
                <span className="truncate">{dm.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Chat Header */}
        <div className="h-[60px] border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            {isChannel ? (
               <Hash className="w-5 h-5 text-slate-400 shrink-0" />
            ) : (
              <AtSign className="w-5 h-5 text-slate-400 shrink-0" />
            )}
            <h2 className="text-[1.25rem] font-medium text-slate-900 truncate">{activeChatInfo?.name}</h2>
            {isChannel && (
              <>
                <div className="w-[1px] h-5 bg-slate-300 mx-2 shrink-0"></div>
                <span className="text-slate-500 text-[14px] truncate hidden sm:inline-block">Coordination and discussion</span>
              </>
            )}
          </div>
          <div className="flex items-center -space-x-2 shrink-0">
            <img src="https://ui-avatars.com/api/?name=Sarah&background=0d9488&color=fff" className="w-8 h-8 rounded-full border-2 border-white relative z-20" />
            <img src="https://ui-avatars.com/api/?name=Mike&background=1e293b&color=fff" className="w-8 h-8 rounded-full border-2 border-white relative z-10" />
            <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white text-[11px] font-bold text-slate-600 flex items-center justify-center relative z-0">
              +4
            </div>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <MessageCircle className="w-12 h-12 mb-4 opacity-20" />
              <p>This is the beginning of your chat history.</p>
            </div>
          ) : (
            activeMessages.map((msg) => (
              msg.isAiSummary ? (
                <div key={msg.id} className="bg-[#f5f3ff] rounded-xl border border-[#ede9fe] p-4 flex gap-3 shadow-sm">
                  <Sparkles className="w-5 h-5 text-[#4f46e5] shrink-0 mt-0.5" />
                  <p className="text-[14.5px] text-slate-800 leading-relaxed">
                    <span className="font-semibold text-slate-900">AI Summary:</span> {msg.content}
                  </p>
                </div>
              ) : (
                <div key={msg.id} className="flex gap-4">
                  {msg.senderAvatar ? (
                    <img src={msg.senderAvatar} alt={msg.senderName} className="w-10 h-10 rounded-full mt-1 shadow-sm object-cover shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm mt-1 shadow-sm shrink-0">
                      {msg.senderInitials}
                    </div>
                  )}
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-semibold text-slate-900 text-[15px]">{msg.senderName}</span>
                      <span className="text-[12px] text-slate-400">{msg.timestamp}</span>
                    </div>
                    <p className="text-[15px] text-slate-700 leading-relaxed mb-3 whitespace-pre-wrap">
                      {msg.content}
                    </p>
                    
                    {msg.hasTaskPill && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f5f3ff] border border-[#ede9fe] rounded-full cursor-pointer hover:bg-indigo-100 transition-colors">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4f46e5]" />
                        <span className="text-[12px] font-medium text-slate-700">{msg.hasTaskPill}</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-6 pt-0">
          <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl flex flex-col focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all shadow-sm">
            {/* Toolbar */}
            <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-200">
              <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><Bold className="w-4 h-4" /></button>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><Italic className="w-4 h-4" /></button>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><LinkIcon className="w-4 h-4" /></button>
              <div className="w-[1px] h-4 bg-slate-300 mx-1"></div>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><List className="w-4 h-4" /></button>
            </div>
            
            {/* Input */}
            <textarea 
              rows={3}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Message ${isChannel ? '#' : ''}${activeChatInfo?.name}...`}
              className="w-full bg-transparent border-none focus:outline-none resize-none px-4 py-3 text-[15px] text-slate-800 placeholder-slate-400"
            ></textarea>
            
            {/* Bottom Actions */}
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-1">
                <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full bg-white border border-slate-200 shadow-sm transition-colors"><Plus className="w-4 h-4" /></button>
                <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><Smile className="w-4 h-4" /></button>
                <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><AtSign className="w-4 h-4" /></button>
                <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"><Paperclip className="w-4 h-4" /></button>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleAiDraft}
                  disabled={isDrafting}
                  className="flex items-center gap-1.5 text-[#4f46e5] font-semibold text-[13px] hover:bg-indigo-50 px-2 py-1 rounded transition-colors disabled:opacity-50"
                >
                  {isDrafting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {isDrafting ? "Drafting..." : "AI Draft"}
                </button>
                <button 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-[#4f46e5] text-white rounded-lg text-[13px] font-semibold hover:bg-indigo-600 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
