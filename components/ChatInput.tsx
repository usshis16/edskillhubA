
import React, { useState, useRef, useEffect } from 'react';
import { Task } from '../types';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  activeTask: Task | null;
  setActiveTask: (task: Task | null) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, activeTask, setActiveTask }) => {
  const [inputValue, setInputValue] = useState('');
  const [showToolsMenu, setShowToolsMenu] = useState(false);
  const [showAddMenu, setShowAddMenu] = useState(false);

  const toolsMenuRef = useRef<HTMLDivElement>(null);
  const addMenuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(target)) {
        setShowToolsMenu(false);
      }
      if (addMenuRef.current && !addMenuRef.current.contains(target)) {
        setShowAddMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (activeTask && inputRef.current) {
      inputRef.current.focus();
    }
  }, [activeTask]);

  const handleSubmit = () => {
    if ((inputValue.trim() || activeTask) && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const tools: Task[] = [
    { id: 'image', label: 'Create image', icon: 'palette', desc: 'Create stunning visuals from text', color: 'text-yellow-500', placeholder: 'Describe your image' },
    { id: 'code', label: 'Code Assistant', icon: 'code', desc: 'Debug & write scripts', color: 'text-purple-500', placeholder: 'Describe the bug or script you need' },
    { id: 'write', label: 'Creative Writing', icon: 'edit', desc: 'Stories & professional copy', color: 'text-pink-500', placeholder: 'Describe what you want to write' },
    { id: 'math', label: 'Math Expert', icon: 'calculate', desc: 'Solve complex equations', color: 'text-orange-500', placeholder: 'Enter your math problem' },
    { id: 'search', label: 'Web Search', icon: 'public', desc: 'Real-time information', color: 'text-blue-500', placeholder: 'What are you looking for?' },
  ];

  const addActions = [
    { id: 'pdf', label: 'Upload PDF', icon: 'picture_as_pdf' },
    { id: 'image', label: 'Analyze Image', icon: 'image' },
    { id: 'data', label: 'Sheet/Data', icon: 'table_chart' },
    { id: 'record', label: 'Voice Note', icon: 'mic' },
  ];

  return (
    <div className="relative w-full">
      {/* Tools Menu */}
      {showToolsMenu && (
        <div 
          ref={toolsMenuRef}
          className="absolute bottom-full mb-4 left-0 w-[300px] bg-white dark:bg-[#2d2e30] rounded-[2rem] shadow-2xl border border-gray-100 dark:border-white/5 p-4 z-50 animate-in fade-in slide-in-from-bottom-4"
        >
          <div className="px-3 mb-3">
            <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Select an AI Tool</span>
          </div>
          <div className="space-y-1">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveTask(tool);
                  setShowToolsMenu(false);
                }}
                className={`w-full flex items-center gap-4 p-3 rounded-2xl transition-all text-left group ${
                  activeTask?.id === tool.id ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-gray-50 dark:hover:bg-white/5'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center ${tool.color}`}>
                  <span className="material-icons-outlined text-[20px]">{tool.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-bold text-[#1f1f1f] dark:text-white">{tool.label}</p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500 leading-tight">{tool.desc}</p>
                </div>
                {activeTask?.id === tool.id && (
                  <span className="material-icons text-blue-500 text-sm">check_circle</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add Menu */}
      {showAddMenu && (
        <div 
          ref={addMenuRef}
          className="absolute bottom-full mb-4 left-0 w-[220px] bg-white dark:bg-[#2d2e30] rounded-[1.5rem] shadow-2xl border border-gray-100 dark:border-white/5 p-2 z-50 animate-in fade-in slide-in-from-bottom-2"
        >
          {addActions.map((action) => (
            <button
              key={action.id}
              onClick={() => setShowAddMenu(false)}
              className="group w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all text-left"
            >
              <span className="material-icons-outlined text-[20px] text-gray-400 group-hover:text-primary transition-colors">{action.icon}</span>
              <span className="text-[14px] font-medium text-gray-700 dark:text-gray-200">{action.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Input Container */}
      <div className="w-full bg-white dark:bg-[#2d2e30] rounded-[2.5rem] p-4 shadow-xl border border-gray-100 dark:border-white/5 transition-all duration-300">
        <div className="flex flex-col px-4 pt-1">
          {/* Active Tool Chip - Redesigned to match image */}
          {activeTask && (
            <div className="flex items-center self-start mb-4 px-3 py-1.5 bg-[#f0f4ff] dark:bg-blue-900/20 rounded-[10px] border border-[#dce4f5] dark:border-blue-800/50 animate-in fade-in zoom-in-95 backdrop-blur-sm">
              <span className="text-[14px] mr-2">
                {activeTask.id === 'image' ? '🎨' : activeTask.id === 'write' ? '✍️' : activeTask.id === 'learn' ? '🎓' : '🚀'}
              </span>
              <span className="text-[11px] font-black text-[#1a73e8] dark:text-blue-400 uppercase tracking-widest">{activeTask.label}</span>
              <button 
                onClick={() => setActiveTask(null)}
                className="ml-2.5 text-[#1a73e8]/50 hover:text-[#1a73e8] dark:hover:text-blue-200 flex items-center transition-colors"
              >
                <span className="material-icons text-[14px]">close</span>
              </button>
            </div>
          )}
          
          <input
            ref={inputRef}
            className={`w-full bg-transparent border-none text-[17px] text-[#1f1f1f] dark:text-[#e3e3e3] placeholder-[#d1e1f5] dark:placeholder-gray-600 focus:ring-0 p-0 font-medium h-10 ${
              activeTask ? 'placeholder-[#d1e1f5]' : ''
            }`}
            placeholder={activeTask?.placeholder || "Let's write or build together"}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        
        <div className="flex items-center justify-between mt-3 pl-1">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-all"
              title="Add attachment"
            >
              <span className="material-icons text-[24px]">add</span>
            </button>
            
            <button 
              onClick={() => setShowToolsMenu(!showToolsMenu)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all ${
                activeTask 
                  ? 'bg-[#f0f4ff] dark:bg-blue-900/30 border-[#dce4f5] dark:border-blue-800 text-[#1a73e8] dark:text-blue-400 shadow-sm' 
                  : 'bg-[#f0f4ff]/50 dark:bg-white/5 border-[#e8f0fe] dark:border-white/10 text-[#1a73e8] dark:text-blue-300'
              }`}
            >
              <span className="material-icons-outlined text-[18px]">tune</span>
              <span className="text-[13.5px] font-bold">Tools</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 ml-0.5"></span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-9 h-9 text-gray-400 hover:text-gray-600 transition-all flex items-center justify-center">
              <span className="material-icons text-[22px]">mic</span>
            </button>
            
            <button 
              onClick={handleSubmit}
              disabled={(!inputValue.trim() && !activeTask) || isLoading}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                !inputValue.trim() && !activeTask
                  ? 'bg-gray-50 dark:bg-white/5 text-gray-200 dark:text-gray-700' 
                  : 'bg-primary text-white hover:scale-105 active:scale-95 shadow-lg'
              }`}
            >
              <span className="material-icons text-[20px] transform rotate-[-25deg] translate-x-0.5">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
