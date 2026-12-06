import React from 'react';
import { Award, BarChart3, Home, Calendar, FileCheck2, ShieldAlert, Coins, MessageSquare, Megaphone } from 'lucide-react';
import type { AppTab } from '../App';

interface FooterProps {
  onSelectTab: (tab: AppTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#080d19] border-t border-slate-800 text-slate-400 py-12 md:py-16 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-slate-800/80">
          
          {/* Brand & Academic Note */}
          <div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => {
                  onSelectTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-display text-xl font-bold text-white tracking-tight hover:text-emerald-400 transition-colors text-left"
              >
                Ideal City <span className="text-emerald-400 text-xs font-sans font-semibold uppercase tracking-wider ml-1">IDC</span>
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-400 max-w-md leading-relaxed">
              Študentský inovačný projekt pre súťaž Smart City technológií. Webová platforma, čo mení sťažnosti na reálne opravy na 2 kliky.
            </p>
          </div>

          {/* Clean Navigation Mirror */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
            <button 
              onClick={() => {
                onSelectTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5" />
              <span>O projekte</span>
            </button>

            <a 
              href="#problem" 
              onClick={() => onSelectTab('home')}
              className="hover:text-emerald-400 transition-colors"
            >
              Problém &amp; Analytika
            </a>

            <a 
              href="#features" 
              onClick={() => onSelectTab('home')}
              className="hover:text-emerald-400 transition-colors"
            >
              Funkcie &amp; AI
            </a>

            <a 
              href="#heatmap" 
              onClick={() => onSelectTab('home')}
              className="hover:text-emerald-400 transition-colors"
            >
              Heatmapa samosprávy
            </a>

            <button 
              onClick={() => {
                onSelectTab('model-kpi');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Model, KPI &amp; SWOT</span>
            </button>

            <button 
              onClick={() => {
                onSelectTab('gantt');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-amber-400 hover:text-amber-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Harmonogram (Gantt)</span>
            </button>

            <button 
              onClick={() => {
                onSelectTab('business-feasibility');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Business Case &amp; Feasibility</span>
            </button>

            <button 
              onClick={() => {
                onSelectTab('risk-analysis');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-rose-400 hover:text-rose-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Analýza rizík</span>
            </button>

            <button 
              onClick={() => {
                onSelectTab('financial-analysis');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Finančná analýza</span>
            </button>

            <button 
              onClick={() => {
                onSelectTab('communication-plan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Komunikačný plán</span>
            </button>

            <button 
              onClick={() => {
                onSelectTab('marketing-campaign');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition-colors flex items-center gap-1.5"
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>Marketingová kampaň</span>
            </button>
          </div>

        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Univerzitný inovačný projekt · Model, KPI, SWOT, Gantt, Business Case, Riziká, Financie, Komunikácia &amp; Marketing</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Slovenská republika</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">© 2026 Ideal City (IDC)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
