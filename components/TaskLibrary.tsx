
import React, { useState } from 'react';
import { TaskGuide, WorkCategory } from '../types';
import { CATEGORY_ICONS } from '../constants';
import { Search, ChevronRight, CheckCircle2, XCircle, Wrench, Terminal } from 'lucide-react';

interface Props {
  guides: TaskGuide[];
}

const TaskLibrary: React.FC<Props> = ({ guides }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTask, setSelectedTask] = useState<TaskGuide | null>(null);

  const filteredGuides = guides.filter(g => 
    g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
          type="text"
          placeholder="Search task: Pool, Barn, Outlets, Panel..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-white placeholder-zinc-500 focus:outline-none focus:border-yellow-400 transition-all font-bold"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGuides.map((task) => (
          <button
            key={task.title}
            onClick={() => setSelectedTask(task)}
            className="bg-zinc-900 border-2 border-zinc-800 p-5 rounded-2xl hover:border-yellow-400 transition-all text-left group flex flex-col h-full shadow-lg"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="bg-black/50 p-2 rounded-lg border border-zinc-800 text-yellow-400">
                {CATEGORY_ICONS[task.category]}
              </div>
              <div className={`text-[10px] font-black uppercase px-2 py-1 rounded border ${task.allowedLowTier ? 'border-green-900 text-green-500 bg-green-500/10' : 'border-red-900 text-red-500 bg-red-500/10'}`}>
                {task.allowedLowTier ? 'Allowed Low-Tier' : 'Master Only'}
              </div>
            </div>
            <h3 className="text-lg font-black text-white group-hover:text-yellow-400 transition-colors mb-2 leading-tight">
              {task.title}
            </h3>
            <p className="text-zinc-400 text-xs mb-4 line-clamp-2">
              {task.description}
            </p>
            <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase">{task.category}</span>
              <ChevronRight className="text-yellow-400 group-hover:translate-x-1 transition-transform" size={16} />
            </div>
          </button>
        ))}
      </div>

      {selectedTask && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="bg-zinc-900 border-2 border-zinc-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative">
            <button 
              onClick={() => setSelectedTask(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-yellow-400 hover:text-black transition-colors"
            >
              <XCircle size={24} />
            </button>
            
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-yellow-400 p-3 rounded-xl text-black">
                  {CATEGORY_ICONS[selectedTask.category]}
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase text-white leading-none mb-1">{selectedTask.title}</h2>
                  <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{selectedTask.category}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <section>
                    <h4 className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Wrench size={16} /> Required Tools
                    </h4>
                    <ul className="space-y-2">
                      {selectedTask.tools.map(tool => (
                        <li key={tool} className="flex items-center gap-2 text-zinc-300 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4 className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Terminal size={16} /> Connection Types
                    </h4>
                    <ul className="space-y-2">
                      {selectedTask.connections.map(conn => (
                        <li key={conn} className="flex items-center gap-2 text-zinc-300 text-sm bg-black/40 p-2 rounded border border-zinc-800 font-mono">
                          {conn}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <div className="space-y-6">
                   <section>
                    <h4 className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                      <CheckCircle2 size={16} /> Requirements
                    </h4>
                    <div className="bg-black/60 p-4 rounded-xl border border-zinc-800 space-y-3">
                      {selectedTask.requirements.map(req => (
                        <div key={req} className="flex items-start gap-3 text-xs text-zinc-400 leading-relaxed font-bold">
                          <span className="text-yellow-400 mt-0.5">•</span>
                          {req}
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className={`p-4 rounded-xl border-2 flex flex-col items-center text-center gap-2 ${selectedTask.allowedLowTier ? 'border-green-500/50 bg-green-500/5' : 'border-red-500/50 bg-red-500/5'}`}>
                    {selectedTask.allowedLowTier ? (
                      <>
                        <CheckCircle2 className="text-green-500" size={32} />
                        <span className="text-sm font-black text-green-500 uppercase">Task Allowed for Low-Tier</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="text-red-500" size={32} />
                        <span className="text-sm font-black text-red-500 uppercase">Master License Required</span>
                        <p className="text-[10px] text-zinc-500 italic mt-1 font-medium">Attempting this work without proper licensing may result in legal action or insurance denial.</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskLibrary;
