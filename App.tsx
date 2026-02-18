
import React, { useState, useMemo } from 'react';
import { 
  LayoutGrid, 
  BookOpen, 
  AlertTriangle, 
  Search, 
  ChevronRight, 
  Cpu, 
  Menu,
  X,
  Info
} from 'lucide-react';
import { US_STATES, TASK_GUIDES, CATEGORY_ICONS } from './constants';
import { StateData, TaskGuide, WorkCategory } from './types';
import StateHandbook from './components/StateHandbook';
import TaskLibrary from './components/TaskLibrary';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'handbook' | 'library' | 'ai'>('handbook');
  const [selectedState, setSelectedState] = useState<StateData>(US_STATES[0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-yellow-400 text-black px-4 py-3 shadow-lg flex items-center justify-between border-b-4 border-black">
        <div className="flex items-center gap-2">
          <div className="bg-black p-1 rounded">
            <LayoutGrid className="text-yellow-400 w-6 h-6" />
          </div>
          <h1 className="text-xl font-black uppercase tracking-tighter">SparkGuard <span className="text-black/70">Pro</span></h1>
        </div>
        
        <div className="hidden md:flex items-center gap-6 font-bold uppercase text-sm">
          <button 
            onClick={() => setActiveTab('handbook')}
            className={`transition-colors flex items-center gap-1 ${activeTab === 'handbook' ? 'underline decoration-2 underline-offset-4' : 'hover:text-black/60'}`}
          >
            <BookOpen size={16} /> State Handbook
          </button>
          <button 
            onClick={() => setActiveTab('library')}
            className={`transition-colors flex items-center gap-1 ${activeTab === 'library' ? 'underline decoration-2 underline-offset-4' : 'hover:text-black/60'}`}
          >
            <LayoutGrid size={16} /> Task Library
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`transition-colors flex items-center gap-1 ${activeTab === 'ai' ? 'underline decoration-2 underline-offset-4' : 'hover:text-black/60'}`}
          >
            <Cpu size={16} /> Spark AI
          </button>
        </div>

        <button 
          className="md:hidden p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black pt-20 px-6 flex flex-col gap-6 text-2xl font-black uppercase md:hidden">
           <button 
            onClick={() => { setActiveTab('handbook'); setMobileMenuOpen(false); }}
            className={`flex items-center gap-4 ${activeTab === 'handbook' ? 'text-yellow-400' : 'text-white'}`}
          >
            <BookOpen size={32} /> State Handbook
          </button>
          <button 
            onClick={() => { setActiveTab('library'); setMobileMenuOpen(false); }}
            className={`flex items-center gap-4 ${activeTab === 'library' ? 'text-yellow-400' : 'text-white'}`}
          >
            <LayoutGrid size={32} /> Task Library
          </button>
          <button 
            onClick={() => { setActiveTab('ai'); setMobileMenuOpen(false); }}
            className={`flex items-center gap-4 ${activeTab === 'ai' ? 'text-yellow-400' : 'text-white'}`}
          >
            <Cpu size={32} /> Spark AI
          </button>
        </div>
      )}

      {/* Warning Banner */}
      <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-2 flex items-center justify-center gap-3 overflow-hidden">
        <AlertTriangle className="text-yellow-500 flex-shrink-0" size={18} />
        <p className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-widest font-bold whitespace-nowrap animate-pulse">
          WARNING: ALWAYS VERIFY LOCAL NEC CODES AND PERMIT REQUIREMENTS BEFORE COMMENCING WORK.
        </p>
        <AlertTriangle className="text-yellow-500 flex-shrink-0" size={18} />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full p-4 md:p-6 pb-24">
        {activeTab === 'handbook' && (
          <StateHandbook 
            selectedState={selectedState} 
            onStateSelect={setSelectedState} 
            states={US_STATES} 
          />
        )}
        {activeTab === 'library' && <TaskLibrary guides={TASK_GUIDES} />}
        {activeTab === 'ai' && <AIAssistant selectedState={selectedState} />}
      </main>

      {/* Bottom Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-yellow-400 text-black h-12 flex items-center px-4 font-mono text-[10px] uppercase font-bold justify-between border-t-4 border-black z-30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-600 animate-ping"></div>
            <span>System Ready</span>
          </div>
          <div className="hidden sm:block border-l border-black/20 h-4 mx-2"></div>
          <span className="hidden sm:block">Context: {selectedState.name} (NEC 2023)</span>
        </div>
        <div className="flex items-center gap-2">
          <Info size={14} />
          <span>v1.2.4-BETA</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
