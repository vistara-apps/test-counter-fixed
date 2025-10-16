'use client';
import { useState } from 'react';
import { Plus, Minus, RotateCcw, Sparkles } from 'lucide-react';

export function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="space-y-8">
      {/* Counter Display */}
      <div className="counter-display">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          <h2 className="text-2xl font-bold text-fg">Magical Counter</h2>
          <Sparkles className="w-8 h-8 text-accent animate-pulse" />
        </div>
        <div className="text-8xl font-bold text-accent mb-2 transition-all duration-300 hover:scale-110">
          {count}
        </div>
        <p className="text-fg/70 text-sm">Current Count</p>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-3 gap-4">
        <button
          onClick={decrement}
          className="btn-magical flex items-center justify-center gap-2"
          aria-label="Decrement counter"
        >
          <Minus className="w-6 h-6" />
          <span className="hidden sm:inline">Decrease</span>
        </button>

        <button
          onClick={reset}
          className="glass-card px-8 py-4 font-bold text-fg hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2"
          style={{ borderRadius: 'var(--border-radius)' }}
          aria-label="Reset counter"
        >
          <RotateCcw className="w-6 h-6" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <button
          onClick={increment}
          className="btn-magical flex items-center justify-center gap-2"
          aria-label="Increment counter"
        >
          <Plus className="w-6 h-6" />
          <span className="hidden sm:inline">Increase</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 text-center" style={{ borderRadius: 'var(--border-radius)' }}>
          <div className="text-3xl font-bold text-accent">{Math.abs(count)}</div>
          <div className="text-fg/70 text-sm mt-1">Absolute Value</div>
        </div>
        <div className="glass-card p-4 text-center" style={{ borderRadius: 'var(--border-radius)' }}>
          <div className="text-3xl font-bold text-accent">{count >= 0 ? '+' : '-'}</div>
          <div className="text-fg/70 text-sm mt-1">Sign</div>
        </div>
      </div>
    </div>
  );
}
