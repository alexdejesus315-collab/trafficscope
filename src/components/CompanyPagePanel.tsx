import React, { useEffect, useState } from 'react';
import { SectionHeader } from './SectionHeader';

interface CompanyPagePanelProps {
  title: string;
  children: React.ReactNode;
}

export function CompanyPagePanel({ title, children }: CompanyPagePanelProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`min-h-screen bg-background text-foreground transition-opacity duration-200 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <SectionHeader />

      <main className="max-w-3xl mx-auto px-4 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          {title}
        </h1>

        <div className="prose prose-sm max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-semibold prose-h2:text-lg prose-strong:text-foreground">
          {children}
        </div>
      </main>
    </div>
  );
}