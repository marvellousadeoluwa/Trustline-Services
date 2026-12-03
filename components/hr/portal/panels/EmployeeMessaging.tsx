'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Users,
  Search,
  CheckCircle2,
  Smile,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  HrStore,
} from '@/lib/hr-center';

interface EmployeeMessagingProps {
  session: EmployeeSession;
}

interface Message {
  id: string;
  senderName: string;
  senderId: string;
  text: string;
  time: string;
  isSelf: boolean;
}

export default function EmployeeMessaging({ session }: EmployeeMessagingProps) {
  const { employee, company } = session;
  const team = HrStore.getStaff(company.id).filter((s) => s.id !== employee.id);

  const [activeRecipient, setActiveRecipient] = useState(team[0] || null);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    [team[0]?.id || 'default']: [
      {
        id: 'm1',
        senderName: team[0]?.name || 'Colleague',
        senderId: team[0]?.id || 'default',
        text: `Hello ${employee.name.split(' ')[0]}! Welcome to the new internal Trustline HR messaging workspace.`,
        time: '09:15 AM',
        isSelf: false,
      },
    ],
  });
  const [inputText, setInputText] = useState('');

  const currentMessages = activeRecipient ? messages[activeRecipient.id] || [] : [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeRecipient) return;

    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      senderName: employee.name,
      senderId: employee.id,
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSelf: true,
    };

    setMessages((prev) => ({
      ...prev,
      [activeRecipient.id]: [...(prev[activeRecipient.id] || []), newMsg],
    }));

    setInputText('');
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-brand-gold" />
          Instant Messaging & Team Communications
        </h2>
        <p className="text-xs text-trust-blue/70">
          Encrypted, internal direct messaging between verified colleagues at {company.name}.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/80 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 flex flex-col md:flex-row h-[600px]">
        {/* Left Side: Colleague Roster */}
        <div className="w-full md:w-72 border-r border-border-grey/50 flex flex-col bg-white/50">
          <div className="p-4 border-b border-border-grey/50">
            <span className="text-xs font-bold text-trust-blue uppercase tracking-wider block mb-2">
              Conversations
            </span>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-trust-blue/40" />
              <input
                type="text"
                placeholder="Search colleagues..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-white/90 bg-white/80 text-xs text-trust-blue focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-border-grey/30">
            {team.length === 0 ? (
              <p className="p-4 text-xs text-trust-blue/60 text-center">No other staff members found.</p>
            ) : (
              team.map((colleague) => {
                const isSelected = activeRecipient?.id === colleague.id;
                return (
                  <button
                    key={colleague.id}
                    onClick={() => setActiveRecipient(colleague)}
                    className={`w-full p-3.5 text-left flex items-center gap-3 transition-colors ${
                      isSelected ? 'bg-trust-blue/10 border-l-4 border-trust-blue' : 'hover:bg-white/60'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center font-bold text-white text-xs shrink-0 shadow-sm">
                      {colleague.name.charAt(0)}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-trust-blue truncate">{colleague.name}</p>
                      <p className="text-[11px] text-trust-blue/60 truncate">{colleague.role}</p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Chat Window */}
        <div className="flex-1 flex flex-col bg-white/80">
          {activeRecipient ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-border-grey/50 flex items-center justify-between bg-white/70">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-trust-blue flex items-center justify-center font-bold text-white text-xs">
                    {activeRecipient.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-trust-blue">{activeRecipient.name}</h3>
                    <p className="text-[10px] text-trust-blue/60">{activeRecipient.department} • Active</p>
                  </div>
                </div>
              </div>

              {/* Message Feed */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {currentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.isSelf ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-md p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.isSelf
                          ? 'bg-trust-blue text-white rounded-br-none shadow-sm'
                          : 'bg-white border border-border-grey/60 text-trust-blue rounded-bl-none shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-trust-blue/40 mt-1 px-1">{msg.time}</span>
                  </div>
                ))}
              </div>

              {/* Message Input Box */}
              <form onSubmit={handleSend} className="p-3 border-t border-border-grey/50 flex items-center gap-2 bg-white/90">
                <input
                  type="text"
                  placeholder={`Message ${activeRecipient.name.split(' ')[0]}...`}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-trust-blue text-white shadow hover:bg-trust-blue/90"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-xs text-trust-blue/60">
              Select a colleague on the left to start a conversation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

