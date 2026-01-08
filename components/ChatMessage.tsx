
import React from 'react';
import { Message, MessageRole } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'} animate-message-entry`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start gap-4`}>
        {/* Avatar Section with Logo */}
        <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs shadow-sm border transition-transform hover:scale-110 ${
          isUser 
            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 border-indigo-100 dark:border-indigo-800' 
            : 'bg-white dark:bg-white/10 border-white dark:border-white/5 backdrop-blur-sm'
        }`}>
          {isUser ? (
            'JD'
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#F97316"/>
              <path d="M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="#F97316"/>
            </svg>
          )}
        </div>
        
        {/* Message Bubble Section */}
        <div className={`p-4 rounded-2xl shadow-sm border transition-all hover:shadow-md ${
          isUser 
            ? 'bg-[#1a73e8] text-white border-transparent' 
            : 'bg-white dark:bg-[#2d2e30] text-[#1f1f1f] dark:text-[#e3e3e3] border-gray-100 dark:border-white/5'
        }`}>
          {message.type === 'image' && message.imageUrl ? (
            <div className="space-y-3">
              <div className="relative group overflow-hidden rounded-xl">
                <img src={message.imageUrl} alt="Generated" className="rounded-xl w-full max-w-sm transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
              </div>
              <p className="text-sm opacity-90 font-medium">{message.content}</p>
            </div>
          ) : (
            <div className={`prose ${isUser ? 'prose-invert' : 'dark:prose-invert'} prose-sm max-w-none whitespace-pre-wrap leading-relaxed`}>
              {message.content || (
                <div className="flex gap-1.5 py-1.5 px-1">
                  <div className="w-2 h-2 bg-[#F97316]/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-[#F97316]/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-[#F97316]/20 rounded-full animate-bounce"></div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes message-entry {
          0% { opacity: 0; transform: translateY(15px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-message-entry {
          animation: message-entry 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default ChatMessage;
