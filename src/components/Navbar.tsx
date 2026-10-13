import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, BarChart3, Home } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'model-kpi';
  onSelectTab: (tab: 'home' | 'model-kpi') => void;
  onOpenSimulator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  onSelectTab, 
  onOpenSimulator 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: 'home' | 'model-kpi', hash?: string) => {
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

        {/* Zone 2: Navigation Links & Subpage Tab Switcher */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          
          {/* Main Tab 1: Domov / O projekte */}
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors py-1 relative ${
              activeTab === 'home'
                ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-emerald-400'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Domov / O projekte
          </button>

          {activeTab === 'home' ? (
            <>
              <a href="#problem" className="text-slate-300 hover:text-white transition-colors">
                Problém
              </a>
              <a href="#features" className="text-slate-300 hover:text-white transition-colors">
                Funkcie &amp; AI
              </a>
              <a href="#simulator" className="text-slate-300 hover:text-white transition-colors">
                AI Simulátor
              </a>
              <a href="#heatmap" className="text-slate-300 hover:text-white transition-colors">
                Heatmapa
              </a>
            </>
          ) : (
            <>
              <a
                href="#model-agile"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Model Agile
              </a>
              <a
                href="#kpi-section"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Metriky KPI
              </a>
              <a
                href="#swot"
                className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
              >
                SWOT Analýza
              </a>
            </>
          )}

          {/* Main Tab 2: Model, KPI & SWOT */}
          <button
            onClick={() => handleNavClick('model-kpi')}
            className={`flex items-center gap-1.5 py-1 px-2.5 rounded-md transition-colors relative ${
              activeTab === 'model-kpi'
                ? 'bg-slate-800 text-emerald-400 font-semibold border border-emerald-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Model, KPI &amp; SWOT</span>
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
        <div className="md:hidden flex items-center">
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
        <div className="md:hidden border-b border-slate-800 bg-[#0F172A] px-6 py-4 space-y-3">
          
          <div className="pb-2 border-b border-slate-800 flex gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'home' ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Domov / O projekte
            </button>
            <button
              onClick={() => handleNavClick('model-kpi')}
              className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'model-kpi' ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Model, KPI &amp; SWOT
            </button>
          </div>

          {activeTab === 'home' ? (
            <>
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
            </>
          ) : (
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
