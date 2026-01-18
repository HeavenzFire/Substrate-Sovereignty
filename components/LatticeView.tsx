import React from 'react';
import { LatticeNode } from '../types';

interface LatticeViewProps {
  data: LatticeNode[];
}

const LatticeView: React.FC<LatticeViewProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center border border-dashed border-green-900/50 bg-black/20 text-green-900 font-mono text-sm">
        [ NO_ACTIVE_FRAGMENTS_DETECTED ]
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 font-mono">
       <div className="mb-1 flex justify-between border-b border-green-900 pb-1 text-[10px] uppercase text-green-700">
        <span>Hash</span>
        <span>Timestamp</span>
      </div>
      <div className="custom-scrollbar max-h-[400px] overflow-y-auto pr-2">
        {data.slice().reverse().map((node) => (
          <div 
            key={node.h + node.t} 
            className="group mb-3 border-l border-green-900 bg-zinc-900/30 p-2 transition-all hover:border-green-500 hover:bg-zinc-900/80"
          >
            <div className="mb-1 flex items-center justify-between text-[10px] text-green-800 group-hover:text-green-600">
              <span className="font-bold tracking-wider">#{node.h}</span>
              <span>{new Date(node.t).toLocaleTimeString()}</span>
            </div>
            <div className="break-words text-xs leading-relaxed text-green-400/80 group-hover:text-green-300">
              {node.data}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatticeView;
