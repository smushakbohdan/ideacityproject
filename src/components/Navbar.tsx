import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, BarChart3, Home, Calendar, Workflow } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'model-kpi' | 'gantt';
  onSelectTab: (tab: 'home' | 'model-kpi' | 'gantt') => void;
  onOpenSimulator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  onSelectTab, 
  onOpenSimulator 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: 'home' | 'model-kpi' | 'gantt', hash?: string) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Zone 1: Single text wordmark */}
        <button 
          onClick={() => handleNavClick('home')}
          className="font-display text-xl font-bold tracking-tight text-white hover:text-emerald-400 transition-colors whitespace-nowrap flex items-center text-left"
        >
          Ideal City <span className="text-emerald-400 font-sans text-xs font-semibold uppercase tracking-wider ml-1.5">IDC</span>
        </button>

        {/* Zone 2: Navigation Links & Subpage Tab Switchers */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          
          {/* Main Tab 1: Domov / O projekte */}
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors py-1 relative whitespace-nowrap ${
              activeTab === 'home'
                ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-emerald-400'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Domov / O projekte
          </button>

          {activeTab === 'home' && (
            <>
              <a href="#problem" className="text-slate-300 hover:text-white transition-colors">
                Problém
              </a>
              <a href="#features" className="text-slate-300 hover:text-white transition-colors">
                Funkcie &amp; AI
              </a>
              <a href="#heatmap" className="text-slate-300 hover:text-white transition-colors">
                Heatmapa
              </a>
            </>
          )}

          {activeTab === 'model-kpi' && (
            <>
              <a href="#model-agile" className="text-slate-300 hover:text-white transition-colors">
                Model Agile
              </a>
              <a href="#kpi-section" className="text-slate-300 hover:text-white transition-colors">
                Metriky KPI
              </a>
              <a href="#swot" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                SWOT Analýza
              </a>
            </>
          )}

          {activeTab === 'gantt' && (
            <>
              <button
                onClick={() => {
                  const el = document.querySelector('#gantt-root');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-slate-300 hover:text-white transition-colors"
              >
                Časová os
              </button>
              <button
                onClick={() => {
                  const el = document.querySelector('table');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-slate-300 hover:text-white transition-colors"
              >
                Matica WBS
              </button>
            </>
          )}

          {/* Main Tab 2: Model, KPI & SWOT */}
          <button
            onClick={() => handleNavClick('model-kpi')}
            className={`flex items-center gap-1.5 py-1 px-2.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'model-kpi'
                ? 'bg-slate-800 text-emerald-400 font-semibold border border-emerald-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Model, KPI &amp; SWOT</span>
          </button>

          {/* Main Tab 3: Harmonogram (Gantt) */}
          <button
            onClick={() => handleNavClick('gantt')}
            className={`flex items-center gap-1.5 py-1 px-2.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'gantt'
                ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Harmonogram (Gantt)</span>
          </button>
        </nav>

        {/* Zone 3: Primary action button */}
        <div className="hidden sm:flex items-center gap-3">
          {activeTab === 'home' ? (
            <button
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors shadow-sm whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              <span>Vyskúšať podnet</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => handleNavClick('home')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors shadow-sm whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 text-emerald-400" />
              <span>O projekte</span>
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white focus:outline-none"
            aria-label="Prepnúť menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#0F172A] px-5 py-4 space-y-3">
          
          {/* Segmented tab switch buttons */}
          <div className="pb-3 border-b border-slate-800 grid grid-cols-3 gap-1.5">
            <button
              onClick={() => handleNavClick('home')}
              className={`py-2 text-center text-[11px] font-semibold rounded-lg transition-colors ${
                activeTab === 'home' ? 'bg-emerald-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Domov
            </button>
            <button
              onClick={() => handleNavClick('model-kpi')}
              className={`py-2 text-center text-[11px] font-semibold rounded-lg transition-colors ${
                activeTab === 'model-kpi' ? 'bg-emerald-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Model &amp; KPI
            </button>
            <button
              onClick={() => handleNavClick('gantt')}
              className={`py-2 text-center text-[11px] font-semibold rounded-lg transition-colors ${
                activeTab === 'gantt' ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Gantt
            </button>
          </div>

          {activeTab === 'home' && (
            <div className="space-y-2 py-1">
              <a
                href="#problem"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-200 hover:text-emerald-400"
              >
                Problém a analytika
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-200 hover:text-emerald-400"
              >
                Funkcie a AI
              </a>
              <a
                href="#simulator"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-200 hover:text-emerald-400"
              >
                Interaktívny AI Simulátor
              </a>
              <a
                href="#heatmap"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-200 hover:text-emerald-400"
              >
                Heatmapa samosprávy
              </a>
              <a
                href="#audience"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-200 hover:text-emerald-400"
              >
                Cieľová skupina
              </a>
            </div>
          )}

          {activeTab === 'model-kpi' && (
            <div className="py-2 space-y-2 text-sm">
              <a
                href="#model-agile"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-emerald-400 font-medium"
              >
                1. Model Agile
              </a>
              <a
                href="#kpi-section"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-emerald-400 font-medium"
              >
                2. Metriky KPI
              </a>
              <a
                href="#swot"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-cyan-400 hover:text-cyan-300 font-medium"
              >
                3. SWOT Analýza
              </a>
            </div>
          )}

          {activeTab === 'gantt' && (
            <div className="py-2 space-y-2 text-sm">
              <div className="text-xs text-amber-300 font-semibold mb-1">Harmonogram projektu:</div>
              <div className="text-xs text-slate-300">
                12 týždňov · 8 úloh · Kritická cesta: T1 &rarr; T2 &rarr; T4 &rarr; T6 &rarr; T7 &rarr; T8
              </div>
            </div>
          )}

          <div className="pt-2">
            {activeTab === 'home' ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSimulator();
                }}
                className="w-full py-2.5 text-center text-xs font-semibold text-slate-950 bg-emerald-400 rounded-lg hover:bg-emerald-300 transition-colors"
              >
                Vyskúšať podnet na 2 kliky
              </button>
            ) : (
              <button
                onClick={() => handleNavClick('home')}
                className="w-full py-2.5 text-center text-xs font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors border border-slate-700"
              >
                Späť na prezentáciu projektu
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
