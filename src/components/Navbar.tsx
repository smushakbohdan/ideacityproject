import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, BarChart3, Home, Calendar, FileCheck2, ShieldAlert, Coins, MessageSquare, Megaphone } from 'lucide-react';
import type { AppTab } from '../App';

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenSimulator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  onSelectTab, 
  onOpenSimulator 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: AppTab, hash?: string) => {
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
    <header className="sticky top-0 z-50 bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-800/80 transition-all print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        
        {/* Zone 1: Single text wordmark */}
        <button 
          onClick={() => handleNavClick('home')}
          className="font-display text-lg xl:text-xl font-bold tracking-tight text-white hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 flex items-center text-left"
        >
          Ideal City <span className="text-emerald-400 font-sans text-xs font-semibold uppercase tracking-wider ml-1.5">IDC</span>
        </button>

        {/* Zone 2: Primary 8 Subpage Tabs (concise single-line labels) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-xs font-medium">
          
          {/* Tab 1: Domov */}
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors py-1.5 px-1.5 xl:px-2 relative whitespace-nowrap shrink-0 ${
              activeTab === 'home'
                ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-emerald-400'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Domov
          </button>

          {/* Tab 2: Model & KPI */}
          <button
            onClick={() => handleNavClick('model-kpi')}
            title="Model, KPI & SWOT"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'model-kpi'
                ? 'bg-slate-800 text-emerald-400 font-semibold border border-emerald-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <BarChart3 className="hidden xl:inline-block w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Model &amp; KPI</span>
          </button>

          {/* Tab 3: Gantt */}
          <button
            onClick={() => handleNavClick('gantt')}
            title="Harmonogram (Gantt)"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'gantt'
                ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <Calendar className="hidden xl:inline-block w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Gantt</span>
          </button>

          {/* Tab 4: Business Case */}
          <button
            onClick={() => handleNavClick('business-feasibility')}
            title="Business Case & Feasibility"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'business-feasibility'
                ? 'bg-cyan-500/15 text-cyan-300 font-semibold border border-cyan-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <FileCheck2 className="hidden xl:inline-block w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Business Case</span>
          </button>

          {/* Tab 5: Riziká */}
          <button
            onClick={() => handleNavClick('risk-analysis')}
            title="Analýza rizík"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'risk-analysis'
                ? 'bg-rose-500/15 text-rose-300 font-semibold border border-rose-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <ShieldAlert className="hidden xl:inline-block w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span>Riziká</span>
          </button>

          {/* Tab 6: Financie */}
          <button
            onClick={() => handleNavClick('financial-analysis')}
            title="Finančná analýza"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'financial-analysis'
                ? 'bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <Coins className="hidden xl:inline-block w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Financie</span>
          </button>

          {/* Tab 7: Komunikácia */}
          <button
            onClick={() => handleNavClick('communication-plan')}
            title="Komunikačný plán"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'communication-plan'
                ? 'bg-indigo-500/15 text-indigo-300 font-semibold border border-indigo-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <MessageSquare className="hidden xl:inline-block w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>Komunikácia</span>
          </button>

          {/* Tab 8: Marketing */}
          <button
            onClick={() => handleNavClick('marketing-campaign')}
            title="Marketingová kampaň"
            className={`flex items-center gap-1.5 py-1.5 px-2 xl:px-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'marketing-campaign'
                ? 'bg-fuchsia-500/15 text-fuchsia-300 font-semibold border border-fuchsia-500/40 shadow-sm'
                : 'text-slate-300 hover:text-white bg-slate-900/50 border border-slate-800'
            }`}
          >
            <Megaphone className="hidden xl:inline-block w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
            <span>Marketing</span>
          </button>
        </nav>

        {/* Zone 3: Primary action button */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {activeTab === 'home' ? (
            <button
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold tracking-wide text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              <span>Vyskúšať podnet</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => handleNavClick('home')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold tracking-wide text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <Home className="w-3.5 h-3.5 text-emerald-400" />
              <span>O projekte</span>
            </button>
          )}
        </div>

        {/* Mobile / Tablet menu trigger */}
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

      {/* Mobile / Tablet drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#0F172A] px-5 py-4 space-y-3">
          
          {/* Segmented tab switch buttons (8 tabs) */}
          <div className="pb-3 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'home' ? 'bg-emerald-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Domov / O projekte
            </button>
            <button
              onClick={() => handleNavClick('model-kpi')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'model-kpi' ? 'bg-emerald-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Model, KPI &amp; SWOT
            </button>
            <button
              onClick={() => handleNavClick('gantt')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'gantt' ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Harmonogram (Gantt)
            </button>
            <button
              onClick={() => handleNavClick('business-feasibility')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'business-feasibility' ? 'bg-cyan-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Business Case &amp; Feasibility
            </button>
            <button
              onClick={() => handleNavClick('risk-analysis')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'risk-analysis' ? 'bg-rose-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Analýza rizík
            </button>
            <button
              onClick={() => handleNavClick('financial-analysis')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'financial-analysis' ? 'bg-emerald-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Finančná analýza
            </button>
            <button
              onClick={() => handleNavClick('communication-plan')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'communication-plan' ? 'bg-indigo-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Komunikačný plán
            </button>
            <button
              onClick={() => handleNavClick('marketing-campaign')}
              className={`py-2 px-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'marketing-campaign' ? 'bg-fuchsia-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Marketingová kampaň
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
            <div className="py-2 space-y-1 text-sm">
              <div className="text-xs text-amber-300 font-semibold">Harmonogram projektu:</div>
              <div className="text-xs text-slate-300">
                9 týždňov · 10 úloh (A až J) · Kritická cesta: A &rarr; B &rarr; C &rarr; D &rarr; E &rarr; G &rarr; H &rarr; I &rarr; J
              </div>
            </div>
          )}

          {activeTab === 'business-feasibility' && (
            <div className="py-2 space-y-2 text-sm">
              <a
                href="#bc-problem-goals"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-cyan-400 font-medium"
              >
                1. Business Case: Problém a ciele
              </a>
              <a
                href="#bc-competition"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-cyan-400 font-medium"
              >
                2. Analýza konkurencie
              </a>
              <a
                href="#fs-pillars"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-cyan-400 font-medium"
              >
                3. Feasibility Study (Technická, Organizačná, Časová)
              </a>
            </div>
          )}

          {activeTab === 'risk-analysis' && (
            <div className="py-2 space-y-1 text-sm">
              <div className="text-xs text-rose-300 font-semibold">Analýza rizík projektu:</div>
              <div className="text-xs text-slate-300">
                5 rizík (R01–R05) · 3 kritické · 2 vysoké · Priorita R = P × I
              </div>
            </div>
          )}

          {activeTab === 'financial-analysis' && (
            <div className="py-2 space-y-1 text-sm">
              <div className="text-xs text-emerald-300 font-semibold">Finančná analýza (12 mesiacov):</div>
              <div className="text-xs text-slate-300">
                Výdavky 17 120 € · Financovanie 17 400 € · Bilancia +280 € · Break-even 4 mestá
              </div>
            </div>
          )}

          {activeTab === 'communication-plan' && (
            <div className="py-2 space-y-1 text-sm">
              <div className="text-xs text-indigo-300 font-semibold">Komunikačný plán:</div>
              <div className="text-xs text-slate-300">
                4 stakeholderi · Interná a externá komunikácia · Komunikačná matica (4 riadky)
              </div>
            </div>
          )}

          {activeTab === 'marketing-campaign' && (
            <div className="py-2 space-y-1 text-sm">
              <div className="text-xs text-fuchsia-300 font-semibold">Marketingová kampaň:</div>
              <div className="text-xs text-slate-300">
                B2C + B2G cieľová skupina · Stratégia Pred a Po · Plagát A3 · Guerilla (~35 €)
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
