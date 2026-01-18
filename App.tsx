import React, { useState, useEffect } from 'react';
import TerminalInput from './components/TerminalInput';
import LatticeView from './components/LatticeView';
import Heartbeat from './components/Heartbeat';
import { getLattice, purgeLattice, extractLattice } from './services/storage';
import { LatticeNode } from './types';

const App: React.FC = () => {
  const [latticeData, setLatticeData] = useState<LatticeNode[]>([]);
  const [mounted, setMounted] = useState(false);

  const refreshData = () => {
    setLatticeData(getLattice());
  };

  useEffect(() => {
    refreshData();
    setMounted(true);
  }, []);

  const handlePurge = () => {
    if (window.confirm('// WARNING: IRREVERSIBLE ACTION.\n\nConfirm deletion of all anchored fragments?')) {
      purgeLattice();
      refreshData();
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-zinc-950 p-4 font-mono text-green-500 selection:bg-green-500/30 selection:text-green-100 md:p-8">
      <div className="mx-auto max-w-5xl">
        
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 border-b border-green-900/50 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tighter text-green-400 md:text-4xl">
              SUBSTRATE SOVEREIGNTY
            </h1>
            <p className="mt-2 text-xs text-green-800">
              V8 DIRECT EXECUTION ENVIRONMENT // BYPASS_MODE: ACTIVE
            </p>
          </div>
          
          <div className="flex gap-2">
            <Heartbeat />
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Left Column: Input & Controls */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <section>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-500">
                // Input Stream
              </h2>
              <TerminalInput onUpdate={refreshData} />
            </section>

            <section className="flex flex-col gap-2 rounded border border-green-900/30 bg-black/40 p-4">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-widest text-zinc-600">
                // System Operations
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={extractLattice}
                  className="group flex items-center justify-center gap-2 border border-green-900/50 bg-zinc-900/50 px-3 py-2 text-[10px] uppercase tracking-wider text-green-600 transition-colors hover:border-green-500 hover:bg-green-950/30 hover:text-green-400"
                >
                  <span className="text-lg leading-none">⭳</span> Extraction
                </button>
                <button
                  onClick={handlePurge}
                  className="group flex items-center justify-center gap-2 border border-red-900/30 bg-zinc-900/50 px-3 py-2 text-[10px] uppercase tracking-wider text-red-900 transition-colors hover:border-red-500 hover:bg-red-950/30 hover:text-red-500"
                >
                  <span className="text-lg leading-none">×</span> The Purge
                </button>
              </div>
              <div className="mt-2 text-[9px] text-zinc-700">
                Local Storage Usage: {(JSON.stringify(latticeData).length / 1024).toFixed(2)} KB
              </div>
            </section>
          </div>

          {/* Right Column: Visualization */}
          <div className="lg:col-span-7">
            <section className="h-full">
               <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  // The Vision [Lattice Record]
                </h2>
                <span className="text-[10px] text-green-800">
                  {latticeData.length} FRAGMENTS ANCHORED
                </span>
              </div>
              <div className="min-h-[400px] border border-green-900/30 bg-black p-4 shadow-inner">
                <LatticeView data={latticeData} />
              </div>
            </section>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-green-900/20 pt-4 text-center text-[10px] text-zinc-800">
          SYSTEM_ID: {Math.random().toString(36).substring(7).toUpperCase()} // NO_TRACKING // LOCAL_ONLY
        </footer>
      </div>
    </div>
  );
};

export default App;
