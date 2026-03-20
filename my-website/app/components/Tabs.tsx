'use client';

import { useState } from 'react';
import About from '../About';
import Resume from '../Resume';
import Certifications from '../Certifications';
import Projects from '../Projects';
import Contact from '../Contact';

type TabType = 'about' | 'resume' | 'certifications' | 'projects' | 'contact';

const tabs: { id: TabType; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<TabType>('about');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'about':
        return <About />;
      case 'resume':
        return <Resume />;
      case 'certifications':
        return <Certifications />;
      case 'projects':
        return <Projects />;
      case 'contact':
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-black text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.35),_transparent_45%),_radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.2),_transparent_50%)]" />
      <div className="absolute top-8 right-8 z-20 flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-lg'
                : 'bg-white/15 text-white hover:bg-white/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center">
        {renderActiveTab()}
      </div>
    </section>
  );
}