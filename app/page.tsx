'use client';
import { useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Counter } from '@/components/Counter';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-accent animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Magical Counter
            </h1>
            <Sparkles className="w-12 h-12 text-accent animate-pulse" />
          </div>
          <p className="text-fg/80 text-lg">
            Experience the magic of counting with style ✨
          </p>
        </div>

        {/* Counter Component */}
        <Counter />

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-fg/60 text-sm">
            Built with OnchainKit on Base 🔵
          </p>
        </div>
      </div>
    </main>
  );
}
