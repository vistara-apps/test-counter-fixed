'use client';
import { useTheme } from '@/components/ThemeProvider';
import { Sparkles } from 'lucide-react';

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'default', name: 'Magical Default', desc: 'Dark blue to purple gradient with silver accents' },
    { id: 'celo', name: 'Celo', desc: 'Black background with yellow accents' },
    { id: 'solana', name: 'Solana', desc: 'Dark purple with magenta accents' },
    { id: 'base', name: 'Base', desc: 'Dark blue with Base blue accents' },
    { id: 'coinbase', name: 'Coinbase', desc: 'Dark navy with Coinbase blue accents' },
  ] as const;

  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-accent animate-pulse" />
            <h1 className="text-5xl font-bold text-fg">Theme Preview</h1>
          </div>
          <p className="text-fg/80">Current theme: <span className="font-bold text-accent">{theme}</span></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id as any)}
              className={`glass-card p-6 text-left transition-all duration-200 hover:bg-white/10 ${
                theme === t.id ? 'ring-2 ring-accent' : ''
              }`}
              style={{ borderRadius: 'var(--border-radius)' }}
            >
              <h3 className="text-xl font-bold text-fg mb-2">{t.name}</h3>
              <p className="text-fg/70 text-sm">{t.desc}</p>
            </button>
          ))}
        </div>

        <div className="glass-card p-8" style={{ borderRadius: 'var(--border-radius)' }}>
          <h2 className="text-2xl font-bold text-fg mb-6">Theme Components</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent"></div>
              <div>
                <div className="font-bold text-fg">Accent Color</div>
                <div className="text-fg/70 text-sm">Primary accent for highlights</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-fg"></div>
              <div>
                <div className="font-bold text-fg">Foreground Color</div>
                <div className="text-fg/70 text-sm">Text and primary content</div>
              </div>
            </div>
            <button className="btn-magical w-full">
              Sample Button
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
