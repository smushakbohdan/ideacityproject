import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  GitCommit, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  ShieldAlert, 
  Maximize2, 
  Minimize2, 
  Printer, 
  Info,
  Workflow,
  Sparkles,
  Check
} from 'lucide-react';

export interface GanttTask {
  id: string; // 'A', 'B', 'C', ...
  name: string;
  phase: string;
  startWeek: number; // 1..9
  durationWeeks: number;
  endWeek: number; // startWeek + durationWeeks - 1
  predecessorsText: string;
  dependencies: string[];
  executionType: 'Sekvenčná' | 'Paralelná';
  isCritical: boolean;
  floatWeeks: number; // 0 for critical, 2 for F
  deliverable: string;
}

export const GANTT_TASKS: GanttTask[] = [
  {
    id: 'A',
    name: 'Výber a schválenie myšlienky',
    phase: 'Iniciácia projektu',
    startWeek: 1,
    durationWeeks: 1,
    endWeek: 1,
    predecessorsText: 'Predchodcovia: – | Trvanie: 1 týž.',
    dependencies: [],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Schválený koncept platformy Ideal City (IDC), akronym a anotácia pod 200 znakov',
  },
  {
    id: 'B',
    name: 'Vytvorenie projektovej webstránky',
    phase: 'Web & Prezentácia',
    startWeek: 2,
    durationWeeks: 1,
    endWeek: 2,
    predecessorsText: 'Predchodcovia: A | Trvanie: 1 týž.',
    dependencies: ['A'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Základná responzívna landing page v Tailwind CSS a React s Hero sekciou',
  },
  {
    id: 'C',
    name: 'Definovanie KPI projektu',
    phase: 'Projektová evaluácia',
    startWeek: 3,
    durationWeeks: 1,
    endWeek: 3,
    predecessorsText: 'Predchodcovia: B | Trvanie: 1 týž.',
    dependencies: ['B'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: '5 exaktných KPI (čas nahlásenia ≤ 30s, použiteľnosť ≥ 90%, AI presnosť ≥ 85%)',
  },
  {
    id: 'D',
    name: 'Analýza používateľov a problémov',
    phase: 'Používateľský výskum',
    startWeek: 4,
    durationWeeks: 1,
    endWeek: 4,
    predecessorsText: 'Predchodcovia: C | Trvanie: 1 týž.',
    dependencies: ['C'],
    executionType: 'Paralelná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Analytika súčasnosti (prečo zlyhávajú dnešné emaily, sťažnosti na Facebooku a byrokracia)',
  },
  {
    id: 'E',
    name: 'Návrh funkcií a scenárov použitia',
    phase: 'Funkčná špecifikácia',
    startWeek: 5,
    durationWeeks: 1,
    endWeek: 5,
    predecessorsText: 'Predchodcovia: D | Trvanie: 1 týž.',
    dependencies: ['D'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Princíp „1 záznam + 99 lajkov“, automatická kategorizácia a proces na 2 kliky',
  },
  {
    id: 'F',
    name: 'Model realizácie a harmonogram',
    phase: 'Projektové riadenie',
    startWeek: 4,
    durationWeeks: 1,
    endWeek: 4,
    predecessorsText: 'Predchodcovia: C | Trvanie: 1 týž.',
    dependencies: ['C'],
    executionType: 'Paralelná',
    isCritical: false,
    floatWeeks: 2, // can finish anywhere before week 7 (T5 or T6)
    deliverable: 'Agilný model vývoja (Agile), inkrementálne šprinty a časová rezerva 2 týždne',
  },
  {
    id: 'G',
    name: 'Návrh obrazoviek a tepelnej mapy',
    phase: 'UI/UX Prototypovanie',
    startWeek: 6,
    durationWeeks: 1,
    endWeek: 6,
    predecessorsText: 'Predchodcovia: E | Trvanie: 1 týž.',
    dependencies: ['E'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Vizuálne makety dispečerského dashboardu, mestská tepelná mapa ohnísk a mobilný formulár',
  },
  {
    id: 'H',
    name: 'Doplnenie obsahu webstránky',
    phase: 'Integrácia obsahu',
    startWeek: 7,
    durationWeeks: 1,
    endWeek: 7,
    predecessorsText: 'Predchodcovia: F, G | Trvanie: 1 týž.',
    dependencies: ['F', 'G'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Nasadenie záložky Model & KPI, SWOT analýzy a interaktívneho Ganttovho diagramu',
  },
  {
    id: 'I',
    name: 'Záverečná prezentácia a kontrola',
    phase: 'QA & Prezentácia',
    startWeek: 8,
    durationWeeks: 1,
    endWeek: 8,
    predecessorsText: 'Predchodcovia: H | Trvanie: 1 týž.',
    dependencies: ['H'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Kompletná kontrola splnenia zadania, validácia textov a príprava podkladov',
  },
  {
    id: 'J',
    name: 'Odovzdanie projektu',
    phase: 'Finálne odovzdanie',
    startWeek: 9,
    durationWeeks: 1,
    endWeek: 9,
    predecessorsText: 'Predchodcovia: I | Trvanie: 1 týž.',
    dependencies: ['I'],
    executionType: 'Sekvenčná',
    isCritical: true,
    floatWeeks: 0,
    deliverable: 'Finálne odovzdanie v Microsoft Teams, publikovaný web a projektová dokumentácia',
  },
];

interface GanttChartProps {
  onBackToHome?: () => void;
}

export const GanttChart: React.FC<GanttChartProps> = ({ onBackToHome }) => {
  const [selectedTask, setSelectedTask] = useState<GanttTask>(GANTT_TASKS[0]);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [criticalOnly, setCriticalOnly] = useState<boolean>(false);

  const totalWeeks = 9;
  const weeks = Array.from({ length: totalWeeks }, (_, i) => i + 1);

  const displayedTasks = criticalOnly
    ? GANTT_TASKS.filter(t => t.isCritical)
    : GANTT_TASKS;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="gantt-root" className={`py-12 md:py-18 bg-[#071015] text-slate-100 transition-all ${presentationMode ? 'px-2' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        {!presentationMode && onBackToHome && (
          <div className="flex items-center justify-between pb-8 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <button 
                onClick={onBackToHome}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Ideal City
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#10E599] font-semibold">Harmonogram projektu (Ganttov diagram)</span>
            </div>

            <button
              onClick={onBackToHome}
              className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Návrat na prezentáciu projektu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Toolbar Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10E599] animate-pulse" />
            <span>Harmonogram: 10 úloh (A až J) · 9 týždňov realizácie</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setCriticalOnly(!criticalOnly)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                criticalOnly
                  ? 'bg-[#10E599]/20 text-[#10E599] border-[#10E599]/50 shadow-sm'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white border-slate-800'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#10E599]" />
              <span>{criticalOnly ? 'Všetky úlohy' : 'Iba kritická cesta'}</span>
            </button>

            <button
              onClick={() => setPresentationMode(!presentationMode)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-1.5"
              title="Prepnúť režim celej šírky pre screenshot do Microsoft Teams"
            >
              {presentationMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{presentationMode ? 'Normálny pohľad' : 'Režim pre Teams'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-1.5"
              title="Tlačiť alebo exportovať ako PDF"
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              <span>Tlač / PDF</span>
            </button>
          </div>
        </div>

        {/* Info callout confirming verification & typo fix */}
        <div className="mb-6 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-start gap-3 text-xs text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-[#10E599] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-semibold text-white">Overenie diagramu:</span> Logika kritickej cesty (9 týždňov), nadväznosti predchodcov a paralelná úloha F s rezervou 2 týždne sú <strong className="text-emerald-400">metodicky 100 % správne</strong>. Preklep v parametri úlohy H bol opravený na štandardné <code className="bg-slate-900 px-1 py-0.5 rounded text-[#10E599]">1 týž.</code> (namiesto pôvodného preklepu „1 týž2.“).
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HLAVNÁ DOSKA GANTTOVHO DIAGRAMU (Presne podľa vzorového obrázka)          */}
        {/* ========================================================================= */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#081216] p-6 sm:p-10 shadow-2xl relative overflow-hidden font-sans">
          
          {/* Header Lockup matching image */}
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#10E599]">
              Ideal City – Ganttov diagram
            </h2>
            <h3 className="text-base sm:text-lg font-semibold text-white mt-1.5">
              Koncept, projektová webstránka, dokumentácia a prezentácia
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Bez programovania aplikácie, API a databázy. Trvania sú orientačným návrhom.
            </p>
          </div>

          {/* Timeline Grid Container */}
          <div className="overflow-x-auto">
            <div className="min-w-[820px]">
              
              {/* Header: Weeks Columns Numbers (T1 to T9) */}
              <div className="grid grid-cols-12 gap-0 pb-3 border-b border-slate-800/80 text-xs font-mono text-slate-300">
                {/* Left Task Labels Column (width: 4 of 12 columns) */}
                <div className="col-span-4 text-left font-sans text-xs font-semibold text-slate-400 pl-1">
                  Úloha a predchodcovia
                </div>

                {/* 8 of 12 columns divided into 9 weeks: using 9 sub-columns */}
                <div className="col-span-8 grid grid-cols-9 text-center">
                  {weeks.map((w) => (
                    <div key={w} className="font-semibold text-slate-300 text-xs">
                      T{w}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks Rows List */}
              <div className="border border-[#142a23] rounded-lg overflow-hidden divide-y divide-[#142a23]">
                {displayedTasks.map((task, rowIndex) => {
                  const isSelected = selectedTask.id === task.id;
                  // Alternating row background colors matching image_7ba6c4d1:
                  // Row 0: darker teal/pine tint (#11201b)
                  // Row 1: deeper dark tint (#07120e)
                  const rowBg = rowIndex % 2 === 0 ? 'bg-[#11201b]' : 'bg-[#07120e]';

                  return (
                    <div 
                      key={task.id}
                      onClick={() => setSelectedTask(task)}
                      className={`grid grid-cols-12 items-stretch transition-colors cursor-pointer group ${rowBg} ${
                        isSelected ? 'ring-1 ring-[#10E599]/80 shadow-[inset_0_0_14px_rgba(16,229,153,0.12)]' : 'hover:brightness-115'
                      }`}
                    >
                      {/* Left: Task Name + Predecessors (Col 1-4) */}
                      <div className="col-span-4 py-2.5 px-3 border-r border-[#142a23] flex flex-col justify-center">
                        <div className="font-bold text-xs sm:text-[13px] text-white flex items-center gap-1.5 leading-snug">
                          <span className={task.isCritical ? 'text-[#10E599]' : 'text-emerald-400 font-mono'}>
                            {task.id}
                          </span>
                          <span className="truncate">{task.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-sans mt-0.5 truncate">
                          {task.predecessorsText}
                        </div>
                      </div>

                      {/* Right: 9 Week Columns with subtle vertical grid dividers matching the image */}
                      <div className="col-span-8 grid grid-cols-9 divide-x divide-[#163028] items-stretch">
                        {weeks.map((weekNum) => {
                          const isTaskActive = weekNum >= task.startWeek && weekNum <= task.endWeek;

                          return (
                            <div 
                              key={weekNum}
                              className="h-11 flex items-center justify-center p-1 relative"
                            >
                              {isTaskActive && (
                                <div
                                  className={`w-full h-8 rounded flex items-center justify-start px-2.5 text-xs font-bold transition-all shadow-md z-10 ${
                                    task.isCritical
                                      ? 'bg-[#19cb8a] text-slate-950 font-black shadow-[0_0_10px_rgba(25,203,138,0.3)]'
                                      : 'bg-[#295646] text-[#6ee7b7] border border-emerald-600/50'
                                  }`}
                                >
                                  <span>{task.id}</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* ========================================================= */}
          {/* FOOTER: KRITICKÁ CESTA, LEGENDA A POZNÁMKY               */}
          {/* ========================================================= */}
          <div className="mt-10 pt-7 border-t border-slate-800/90 space-y-5">
            
            {/* Critical Path Flow (Text) */}
            <div>
              <h4 className="text-base sm:text-lg font-bold text-[#10E599] font-mono tracking-wide">
                Kritická cesta: A &rarr; B &rarr; C &rarr; D &rarr; E &rarr; G &rarr; H &rarr; I &rarr; J = 9 týždňov
              </h4>
            </div>

            {/* Legend Boxes */}
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-sm bg-[#10E599] shrink-0" />
                <span className="text-slate-200">
                  <strong className="text-white">Svetlozelená:</strong> kritické úlohy – nulová časová rezerva
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-sm bg-[#1e463a] border border-emerald-600/50 shrink-0" />
                <span className="text-slate-200">
                  <strong className="text-white">Tmavozelená:</strong> paralelná úloha F – rezerva 2 týždne
                </span>
              </div>
            </div>

            {/* Explanatory Notes */}
            <div className="pt-2 text-xs text-slate-400 space-y-1 leading-relaxed border-t border-slate-900">
              <p>
                <strong className="text-slate-300">T1 = začiatok projektu.</strong> Úloha začína po dokončení všetkých svojich predchodcov.
              </p>
              <p>
                <strong className="text-slate-300">Návrh obrazoviek</strong> znamená iba vizuálne makety, nie vývoj funkčného softvéru.
              </p>
            </div>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* DETAIL VYBRANEJ ÚLOHY (Task Details Card)                                */}
        {/* ========================================================================= */}
        <div className="mt-8 rounded-2xl bg-slate-900/90 border border-slate-800 p-6 sm:p-7 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-8 rounded-lg font-bold text-sm flex items-center justify-center font-mono ${
                selectedTask.isCritical ? 'bg-[#10E599] text-slate-950' : 'bg-[#1e463a] text-[#10E599] border border-emerald-600/40'
              }`}>
                {selectedTask.id}
              </span>
              <div>
                <span className="text-xs text-[#10E599] font-semibold uppercase tracking-wider">{selectedTask.phase}</span>
                <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">{selectedTask.name}</h4>
              </div>
            </div>

            <div className="text-xs font-mono text-slate-300">
              <span>Termín: <strong>T{selectedTask.startWeek}</strong> (Trvanie: 1 týždeň)</span>
              <span className="mx-2">·</span>
              <span className={selectedTask.isCritical ? 'text-[#10E599] font-bold' : 'text-cyan-400'}>
                {selectedTask.isCritical ? 'Kritická cesta' : 'Paralelná úloha (rezerva 2 týždne)'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-semibold text-slate-400 block mb-1">Kľúčový výstup úlohy (Deliverable):</span>
              <p className="text-slate-200 leading-relaxed">{selectedTask.deliverable}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-semibold text-slate-400 block mb-1">Predchodcovia a väzby:</span>
              <p className="text-slate-300">
                {selectedTask.dependencies.length > 0 ? (
                  <>Úloha začína po dokončení: <strong className="text-white">{selectedTask.dependencies.join(', ')}</strong></>
                ) : (
                  <>Počiatočná úloha projektu (štart v T1)</>
                )}
              </p>
              {selectedTask.id === 'F' && (
                <p className="text-cyan-400 mt-1">
                  Úloha F beží v T4 paralelne s úlohou D. Pretože nadväzujúca úloha H začína až v T7, úloha F má časovú rezervu 2 týždne (T5 a T6).
                </p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
