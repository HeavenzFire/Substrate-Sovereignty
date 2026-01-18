import React, { useState, useCallback } from 'react';
import { generateSyntropicFragment } from '../services/geminiService';
import { anchorNode } from '../services/storage';

interface TerminalInputProps {
  onUpdate: () => void;
}

const TerminalInput: React.FC<TerminalInputProps> = ({ onUpdate }) => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastOutput, setLastOutput] = useState<string | null>(null);

  const handleManifest = useCallback(async () => {
    if (!input.trim() || isProcessing) return;

    setIsProcessing(true);
    setLastOutput(null);

    try {
      // Generate fragment via Gemini
      const result = await generateSyntropicFragment(input);
      setLastOutput(result);
      
      // Immediately Anchor it to LocalStorage
      anchorNode(result);
      
      // Update parent view
      onUpdate();
    } catch (e) {
      setLastOutput("// FATAL: EXECUTION_FAILURE");
    } finally {
      setIsProcessing(false);
    }
  }, [input, isProcessing, onUpdate]);

  const handleManualAnchor = useCallback(() => {
    if (!input.trim()) return;
    anchorNode(input);
    setLastOutput(`// MANUAL_ENTRY_ANCHORED: ${input.substring(0, 20)}...`);
    setInput('');
    onUpdate();
  }, [input, onUpdate]);

  return (
    <div className="border border-green-900 bg-zinc-950/80 p-4 font-mono shadow-[0_0_15px_rgba(0,255,0,0.1)]">
      <div className="mb-2 text-xs uppercase tracking-widest text-green-700">
        > Initiate Transmission sequence
      </div>
      
      <div className="flex flex-col gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="h-24 w-full resize-none border-b border-green-900 bg-transparent p-2 text-green-400 focus:border-green-500 focus:outline-none placeholder:text-green-900"
          placeholder="// Enter command prompt or raw data..."
        />
        
        <div className="flex gap-2">
          <button
            onClick={handleManifest}
            disabled={isProcessing || !input}
            className={`flex-1 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all 
              ${isProcessing 
                ? 'cursor-wait bg-green-900 text-green-950' 
                : 'bg-green-900/20 text-green-500 hover:bg-green-500 hover:text-black border border-green-800 hover:shadow-[0_0_10px_#22c55e]'
              }`}
          >
            {isProcessing ? 'Transmitting...' : 'Manifest Fragment (AI)'}
          </button>
          
          <button
            onClick={handleManualAnchor}
            disabled={isProcessing || !input}
            className="flex-1 border border-green-900 px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-600 transition-all hover:border-green-500 hover:text-green-400"
          >
            Direct Anchor (Manual)
          </button>
        </div>
      </div>

      {lastOutput && (
        <div className="mt-4 border-l-2 border-green-500 bg-black/50 p-3">
          <div className="mb-1 text-[10px] text-green-700">LATEST_OUTPUT_STREAM</div>
          <pre className="whitespace-pre-wrap text-sm text-green-300">
            {lastOutput}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TerminalInput;
