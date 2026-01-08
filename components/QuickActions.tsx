
import React, { useState } from 'react';
import { Task } from '../types';

interface QuickActionsProps {
  onAction: (prompt: string) => void;
  isLoading: boolean;
  activeTask: Task | null;
  setActiveTask: (task: Task | null) => void;
}

interface Suggestion {
  label: string;
  prompt: string;
}

interface ActionCategory extends Task {
  suggestions: Suggestion[];
  emoji: string;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onAction, isLoading, activeTask, setActiveTask }) => {
  const [selectedCategory, setSelectedCategory] = useState<ActionCategory | null>(null);

  const categories: ActionCategory[] = [
    {
      id: 'image',
      label: 'Create image',
      emoji: '🎨',
      icon: 'palette',
      desc: 'AI Visuals',
      color: 'from-orange-400 to-pink-500',
      placeholder: 'Describe your image',
      suggestions: [
        { label: 'Cyberpunk City', prompt: 'A hyper-realistic digital artwork of a futuristic cyberpunk city at night with neon signs.' },
        { label: 'Cozy Cabin', prompt: 'A cozy wooden cabin in a snowy forest during sunset, cinematic lighting.' },
        { label: '3D Robot', prompt: 'A cute 3D character of a tiny robot holding a sunflower, Pixar style.' }
      ]
    },
    {
      id: 'write',
      label: 'Write',
      emoji: '✍️',
      icon: 'edit',
      desc: 'Stories/Email',
      color: 'from-blue-400 to-indigo-600',
      placeholder: 'Describe what you want to write',
      suggestions: [
        { label: 'Formal Email', prompt: 'Write a professional email requesting a project deadline extension.' },
        { label: 'Short Story', prompt: 'Write a short sci-fi story about a library that contains every book ever written.' },
        { label: 'Blog Post', prompt: 'Create a blog post outline about mindful meditation for remote workers.' }
      ]
    },
    {
      id: 'learn',
      label: 'Learn',
      emoji: '🎓',
      icon: 'school',
      desc: 'New concepts',
      color: 'from-emerald-400 to-teal-600',
      placeholder: 'What do you want to learn?',
      suggestions: [
        { label: 'Quantum Physics', prompt: 'Explain quantum entanglement using a simple analogy for a 10-year-old.' },
        { label: 'Blockchain', prompt: 'Break down how a blockchain transaction works step-by-step.' },
        { label: 'Coding Tips', prompt: 'What are the best practices for learning a new programming language?' }
      ]
    },
    {
      id: 'boost',
      label: 'Boost',
      emoji: '🚀',
      icon: 'auto_awesome',
      desc: 'Productivity',
      color: 'from-purple-400 to-violet-600',
      placeholder: 'How can I boost your day?',
      suggestions: [
        { label: 'Deep Work', prompt: 'Give me 5 actionable tips to enter a state of deep work today.' },
        { label: 'Motivation', prompt: 'A powerful motivational speech for someone feeling overwhelmed.' },
        { label: 'Habit Tips', prompt: 'Explain the Atomic Habits philosophy and how I can apply it.' }
      ]
    }
  ];

  const handleCategoryClick = (category: ActionCategory) => {
    setSelectedCategory(category);
    setActiveTask(category);
  };

  const handleActionClick = (prompt: string) => {
    onAction(prompt);
  };

  if (selectedCategory) {
    return (
      <div className="flex flex-col items-center w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 px-4">
        <div className="flex items-center justify-between w-full mb-4">
          <button 
            onClick={() => {
              setSelectedCategory(null);
              setActiveTask(null);
            }}
            className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-white transition-all group font-bold text-[10px] uppercase tracking-widest"
          >
            <span className="material-icons text-[14px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Back
          </button>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${selectedCategory.color} text-white font-black text-[9px] shadow-lg shadow-black/5`}>
            <span>{selectedCategory.emoji}</span>
            <span className="uppercase tracking-widest">{selectedCategory.label}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 w-full">
          {selectedCategory.suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => handleActionClick(suggestion.prompt)}
              disabled={isLoading}
              className="group flex items-center bg-white dark:bg-[#2d2e30] hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl px-4 py-2.5 shadow-soft border border-gray-100 dark:border-white/5 transition-all duration-300 disabled:opacity-50 text-left w-full hover:-translate-y-0.5"
            >
              <div className="flex-1">
                <span className="block text-[#1f1f1f] dark:text-white font-bold text-[13px] group-hover:text-primary transition-colors">
                  {suggestion.label}
                </span>
                <span className="text-gray-400 dark:text-gray-500 text-[11px] line-clamp-1 mt-0.5 leading-tight font-medium">
                  {suggestion.prompt}
                </span>
              </div>
              <span className="material-icons text-gray-200 dark:text-gray-700 text-[16px] group-hover:text-primary group-hover:translate-x-1 transition-all">
                east
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap md:flex-nowrap justify-center gap-2 w-full max-w-4xl px-2 animate-in fade-in duration-700">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => handleCategoryClick(category)}
          disabled={isLoading}
          className="group flex flex-1 min-w-[120px] md:min-w-0 items-center bg-white dark:bg-[#2d2e30] hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl p-2.5 shadow-soft border border-gray-100 dark:border-white/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-md disabled:opacity-50 text-left"
        >
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-sm shrink-0 shadow-sm group-hover:scale-110 transition-all duration-500`}>
            {category.emoji}
          </div>
          <div className="ml-2.5 flex-1 overflow-hidden">
            <span className="block text-[#1f1f1f] dark:text-gray-200 font-bold text-[12px] tracking-tight truncate">
              {category.label}
            </span>
            <span className="text-gray-400 dark:text-gray-500 text-[9px] font-bold uppercase tracking-wider block truncate">
              {category.desc}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
