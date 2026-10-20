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
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'model-kpi' | 'gantt'>('home');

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
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation Bar with Subpage Tab Switcher */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSimulator={() => scrollToSection('simulator')}
      />

      {/* Main Content Area: Toggle between 'home', 'model-kpi', and 'gantt' */}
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
            onBackToHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToGantt={() => {
              setActiveTab('gantt');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'gantt' && (
          <GanttChart
            onBackToHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Clean Footer */}
      <Footer
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
