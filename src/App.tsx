import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemComparison } from './components/ProblemComparison';
import { KeyFeatures } from './components/KeyFeatures';
import { InteractiveSimulator } from './components/InteractiveSimulator';
import { MunicipalHeatmap } from './components/MunicipalHeatmap';
import { TargetAudience } from './components/TargetAudience';
import { ModelAndKPI } from './components/ModelAndKPI';
import { GanttChart } from './components/GanttChart';
import { BusinessFeasibility } from './components/BusinessFeasibility';
import { Footer } from './components/Footer';

export type AppTab = 'home' | 'model-kpi' | 'gantt' | 'business-feasibility';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');

  const navigateToTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white print:bg-white print:text-slate-900">
      {/* Top Navigation Bar with Subpage Tab Switcher */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        onOpenSimulator={() => scrollToSection('simulator')}
      />

      {/* Main Content Area: Toggle between 'home', 'model-kpi', 'gantt', and 'business-feasibility' */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* 1. Hero Section with Name, Acronym & verbatim annotation under 200 chars */}
            <Hero
              onScrollToFeatures={() => scrollToSection('features')}
              onScrollToSimulator={() => scrollToSection('simulator')}
            />

            {/* 2. The Problem: Current systems breakdown & 15m vs 30s comparison */}
            <ProblemComparison />

            {/* 3. Key Features: AI Deduplication, AI Categorization, Voting & Heatmap */}
            <KeyFeatures />

            {/* Live Working Interactive Simulator */}
            <InteractiveSimulator />

            {/* Municipal Heatmap Dashboard */}
            <MunicipalHeatmap />

            {/* 4. Target Audience: Citizens vs. Local Governments + Savings Calculator */}
            <TargetAudience />
          </>
        )}

        {activeTab === 'model-kpi' && (
          <ModelAndKPI
            onBackToHome={() => navigateToTab('home')}
            onNavigateToGantt={() => navigateToTab('gantt')}
          />
        )}

        {activeTab === 'gantt' && (
          <GanttChart
            onBackToHome={() => navigateToTab('home')}
          />
        )}

        {activeTab === 'business-feasibility' && (
          <BusinessFeasibility
            onBackToHome={() => navigateToTab('home')}
            onNavigateToGantt={() => navigateToTab('gantt')}
            onNavigateToModelKpi={() => navigateToTab('model-kpi')}
          />
        )}
      </main>

      {/* Clean Footer */}
      <Footer
        onSelectTab={navigateToTab}
      />
    </div>
  );
}
