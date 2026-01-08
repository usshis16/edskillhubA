
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import ChatInput from './components/ChatInput';
import QuickActions from './components/QuickActions';
import ChatMessage from './components/ChatMessage';
import { AppScreen, Message, MessageRole, Task } from './types';
import { streamText, generateImage } from './services/geminiService';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.HOME);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isAutoScrolling = useRef(true);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (scrollContainerRef.current) {
      const { scrollHeight, clientHeight } = scrollContainerRef.current;
      scrollContainerRef.current.scrollTo({
        top: scrollHeight - clientHeight,
        behavior
      });
    }
  };

  useEffect(() => {
    if (!scrollContainerRef.current) return;
    const observer = new MutationObserver(() => {
      if (isAutoScrolling.current) {
        scrollToBottom(isLoading ? 'auto' : 'smooth');
      }
    });
    observer.observe(scrollContainerRef.current, {
      childList: true,
      subtree: true,
      characterData: true
    });
    return () => observer.disconnect();
  }, [isLoading]);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 200;
      isAutoScrolling.current = isAtBottom;
      setShowScrollButton(!isAtBottom);
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      content: text,
      timestamp: Date.now(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    isAutoScrolling.current = true;
    
    setTimeout(() => scrollToBottom('smooth'), 50);

    try {
      const isImageRequest = activeTask?.id === 'image' || 
                            text.toLowerCase().includes('create image') || 
                            text.toLowerCase().includes('generate image');

      if (isImageRequest) {
        const imageUrl = await generateImage(text);
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: MessageRole.MODEL,
          content: `Here is your generated image for: "${text}"`,
          timestamp: Date.now(),
          type: 'image',
          imageUrl
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        let fullResponse = '';
        const aiMessageId = (Date.now() + 1).toString();
        
        setMessages(prev => [...prev, {
          id: aiMessageId,
          role: MessageRole.MODEL,
          content: '',
          timestamp: Date.now(),
          type: 'text'
        }]);

        await streamText(text, messages, (chunk) => {
          fullResponse += chunk;
          setMessages(prev => prev.map(m => 
            m.id === aiMessageId ? { ...m, content: fullResponse } : m
          ));
        });
      }
      setActiveTask(null);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 2).toString(),
        role: MessageRole.MODEL,
        content: "I encountered an error processing your request. Please check your connection.",
        timestamp: Date.now(),
        type: 'text'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full transition-colors duration-500 overflow-hidden bg-[#f8fafd] dark:bg-[#131314]">
      <Sidebar 
        currentScreen={screen} 
        setScreen={setScreen} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <main className="flex-1 flex flex-col items-center relative overflow-hidden">
        <div className="fixed top-6 right-6 z-50">
          <button 
            className="w-11 h-11 rounded-full bg-white dark:bg-[#2d2e30] shadow-md border border-gray-100 dark:border-white/5 text-gray-600 dark:text-gray-300 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            onClick={() => setDarkMode(!darkMode)}
          >
            <span className="material-icons-outlined">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>

        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className={`flex-1 w-full max-w-4xl px-6 pb-4 overflow-y-auto scrollbar-hide flex flex-col transition-all duration-500 ${messages.length === 0 ? 'pt-16' : 'pt-24'}`}
        >
          {messages.length === 0 ? (
            <div className={`flex-1 flex flex-col items-center transition-all duration-500 ${activeTask ? 'justify-start pt-8' : 'justify-center text-center'}`}>
              {!activeTask && (
                <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700">
                  <div className="mb-6 p-4 bg-white dark:bg-[#2d2e30] rounded-3xl shadow-xl border border-gray-100 dark:border-white/5">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#F97316"/>
                      <path d="M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="#F97316"/>
                    </svg>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-black text-[#1f1f1f] dark:text-white mb-2 tracking-tight">
                    Unlock Your Potential
                  </h1>
                  <p className="text-base text-gray-500 dark:text-gray-400 mb-8 max-w-sm font-medium text-center">
                    The AI-powered hub for creative building, masterful writing, and lifelong learning.
                  </p>
                </div>
              )}
              
              <QuickActions 
                onAction={handleSendMessage} 
                isLoading={isLoading} 
                activeTask={activeTask}
                setActiveTask={setActiveTask}
              />
            </div>
          ) : (
            <div className="space-y-2 pb-8">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
            </div>
          )}
        </div>

        {showScrollButton && (
          <button 
            onClick={() => scrollToBottom('smooth')}
            className="absolute bottom-32 right-10 w-10 h-10 rounded-full bg-white dark:bg-[#2d2e30] shadow-lg border border-gray-100 dark:border-white/5 text-[#1a73e8] flex items-center justify-center animate-bounce z-40"
          >
            <span className="material-icons">arrow_downward</span>
          </button>
        )}

        <div className="w-full max-w-4xl px-6 pb-6 pt-2">
          <ChatInput 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading} 
            activeTask={activeTask}
            setActiveTask={setActiveTask}
          />
          <p className="text-center text-[11px] text-gray-400 mt-3 font-medium tracking-wide">
            EdSkill Hub AI can make mistakes. Verify important information.
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
