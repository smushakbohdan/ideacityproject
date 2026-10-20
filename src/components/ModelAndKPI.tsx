import React from 'react';
import { 
  GitBranch, 
  Layers, 
  Users, 
  Sparkles, 
  Target, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  BarChart3, 
  ArrowRight,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { SwotAnalysis } from './SwotAnalysis';

interface ModelAndKPIProps {
  onBackToHome: () => void;
  onNavigateToGantt?: () => void;
}

export const ModelAndKPI: React.FC<ModelAndKPIProps> = ({ onBackToHome, onNavigateToGantt }) => {
  const kpis = [
    {
      id: 'kpi-1',
      number: 'KPI 1',
      name: 'Čas nahlásenia problému',
      area: 'UX & Rýchlosť',
      metric: 'Čas od otvorenia formulára po úspešné odoslanie podnetu (foto + GPS + opis).',
      target: 'Medián času do 30 sekúnd; zároveň aspoň 80 % používateľov dokončí nahlásenie do 60 sekúnd.',
      targetShort: '≤ 30 s (medián)',
      targetSub: '80 % do 60 sekúnd',
      method: 'Používateľské testovanie s meraním času priechodu formulárom.',
      icon: Clock,
      color: 'emerald',
    },
    {
      id: 'kpi-2',
      number: 'KPI 2',
      name: 'Úspešnosť samostatného vytvorenia podnetu',
      area: 'Použiteľnosť',
      metric: 'Schopnosť bežného občana odoslať kompletný podnet bez akejkoľvek asistencie.',
      target: 'Najmenej 90 % používateľov vytvorí podnet (foto, poloha, opis, kategória) bez zásahu.',
      targetShort: '≥ 90 %',
      targetSub: 'bez cudzej pomoci',
      method: 'Pozorovacie testovanie používateľov (sledovanie počtu dokončení bez pomoci tímu).',
      icon: CheckCircle2,
      color: 'blue',
    },
    {
      id: 'kpi-3',
      number: 'KPI 3',
      name: 'Presnosť automatickej AI deduplikácie',
      area: 'Kvalita AI',
      metric: 'Schopnosť AI správne identifikovať a navrhnúť zlúčenie s už existujúcim podnetom.',
      target: 'Presnosť rozpoznania duplicity ≥ 85 %; miera nesprávneho zlúčenia odlišných podnetov < 10 %.',
      targetShort: '≥ 85 %',
      targetSub: 'chybné zlúčenia < 10 %',
      method: 'Validácia na pripravenej testovacej sade podnetov (ground truth dataset).',
      icon: ShieldCheck,
      color: 'amber',
    },
    {
      id: 'kpi-4',
      number: 'KPI 4',
      name: 'Presnosť automatickej AI kategorizácie',
      area: 'Kvalita AI',
      metric: 'Správnosť priradenia tagov/kategórií (#Cesty, #Osvetlenie, #Inklúzia) z fotografie a popisu.',
      target: 'Správne zaradenie podnetu v najmenej 80 % prípadov.',
      targetShort: '≥ 80 %',
      targetSub: 'správne tagy z fotky',
      method: 'Porovnanie navrhnutej kategórie s anotovanou testovacou sadou.',
      icon: Sparkles,
      color: 'teal',
    },
    {
      id: 'kpi-5',
      number: 'KPI 5',
      name: 'Presnosť určenia priorít podnetov',
      area: 'Prínos pre samosprávu',
      metric: 'Zhodu zobrazených kľúčových problémov na mape/rebríčku s reálnou vôľou občanov (hlasmi).',
      target: 'Najmenej 80 % podnetov s najvyšším počtom hlasov je zaradených medzi prioritné body.',
      targetShort: '≥ 80 %',
      targetSub: 'kľúčových problémov na mape',
      method: 'Porovnanie poradia v dashboarde so skutočným počtom hlasov v testovacích dátach.',
      icon: BarChart3,
      color: 'indigo',
    },
  ];

  return (
    <div className="py-12 md:py-18 bg-[#0B1120] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation helper */}
        <div className="flex items-center justify-between pb-8 border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <button 
              onClick={onBackToHome}
              className="text-slate-400 hover:text-white transition-colors"
            >
              Ideal City
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-emerald-400 font-semibold">Riadenie, KPI &amp; SWOT</span>
          </div>

          <button
            onClick={onBackToHome}
            className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <span>Návrat na prezentáciu projektu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Page Title & Subtitle */}
        <div className="mt-10 max-w-4xl">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            Projektová metodika, evaluácia &amp; stratégia
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            Model realizácie, kľúčové metriky (KPI) a SWOT analýza
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Prehľad riadenia vývoja platformy Ideal City: od agilného prístupu s modulárnymi inkrementmi, cez exaktne merateľné ciele (KPI), až po komplexnú SWOT analýzu vnútorných a vonkajších faktorov.
          </p>

          {/* Quick anchor jump navigation */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href="#model-agile"
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
              <span>01. Model Agile</span>
            </a>
            <a
              href="#kpi-section"
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              <span>02. Metriky KPI</span>
            </a>
            <a
              href="#swot"
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-xs font-medium text-cyan-300 hover:text-white transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
              <span>03. SWOT Analýza</span>
            </a>
            {onNavigateToGantt && (
              <button
                onClick={onNavigateToGantt}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/40 hover:border-amber-400 text-xs font-medium text-amber-300 hover:text-white transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>04. Harmonogram &amp; Gantt</span>
              </button>
            )}
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* SEKCIA 1: Model realizácie projektu (Agile / Agilný vývoj)    */}
        {/* ------------------------------------------------------------- */}
        <section id="model-agile" className="mt-16 pt-12 border-t border-slate-800">
          
          {/* Main Agile Header Card */}
          <div className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-8 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 blur-3xl pointer-events-none rounded-full" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <GitBranch className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    Metodika riadenia projektu
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    Model realizácie: Agilný vývoj (Agile)
                  </h2>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>2-týždňové šprinty · Kontinuálna integrácia</span>
              </div>
            </div>

            {/* Podnadpis / Zhrnutie */}
            <div className="mt-6 max-w-4xl">
              <p className="text-base sm:text-lg font-medium text-slate-200 leading-relaxed">
                Prečo je pre Ideal City kritická postupná iteratívna dodávka namiesto rigidného plánovania:
              </p>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Platforma nespája len technické moduly, ale prepája dva diametrálne odlišné svety: rýchlych mobilných používateľov na ulici a procesné postupy mestských úradov. Tradičný vodopádový (Waterfall) model by priniesol vysoké riziko vývoja nepotrebných funkcií, zatiaľ čo Agile zaručuje okamžitú odozvu reality na každý nasadený prvok.
              </p>
            </div>

            {/* 3 Structured Reason Blocks */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Block 1 */}
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-mono text-emerald-400 mb-1">01. Architektúra</div>
                  <h3 className="text-base font-bold text-white mb-2">
                    Modulárna architektúra a inkrementálne nasadzovanie
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Systém sa skladá zo samostatných modulov (AI-deduplikácia, AI-kategorizácia, hlasovanie, tepelná mapa). Agile nám dovoľuje vyvíjať, testovať a uvoľňovať jednotlivé časti postupne ako malé inkrementy bez nutnosti čakať na hotový celok.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-900 text-[11px] text-slate-400">
                  Prínos: Rýchle nasadenie MVP a nízke riziko chýb
                </div>
              </div>

              {/* Block 2 */}
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-mono text-blue-400 mb-1">02. Spätná väzba</div>
                  <h3 className="text-base font-bold text-white mb-2">
                    Neustála spätná väzba od dvoch odlišných skupín
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Potrebujeme priebežne overovať riešenie s obyvateľmi (intuitívnosť rozhrania UX) aj so samosprávou (využiteľnosť dát a priorít). Krátke iterácie zaručujú, že rýchlo odhalíme nedostatky.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-900 text-[11px] text-slate-400">
                  Prínos: Okamžitá validácia UX a potrieb dispečingu
                </div>
              </div>

              {/* Block 3 */}
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-mono text-amber-400 mb-1">03. AI adaptácia</div>
                  <h3 className="text-base font-bold text-white mb-2">
                    Adaptácia AI modelov na reálne dáta z ulice
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Obyvatelia nahlasujú nepredvídateľné situácie a nové typy problémov. Agile nám umožňuje flexibilne dolaďovať presnosť logiky AI a promptov na základe skutočných dát z prevádzky bez prerábania celého jadra systému.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-900 text-[11px] text-slate-400">
                  Prínos: Priebežné dotrénovanie a ladenie promptov
                </div>
              </div>

            </div>

            {/* Iterative Lifecycle Roadmap (Visual proof of Agile delivery) */}
            <div className="mt-10 p-6 rounded-xl bg-slate-950/90 border border-slate-800">
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center justify-between">
                <span>Inkrementálny plán dodávky (Sprinty Ideal City)</span>
                <span className="text-emerald-400 font-mono text-[11px]">Iterácia 1 &rarr; 4</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="font-mono text-emerald-400 text-[11px] font-semibold mb-1">Inkrement 1</div>
                  <div className="font-bold text-white mb-1">Základné hlásenie + GPS</div>
                  <div className="text-slate-400">Testovanie rýchlosti odoslania fotoaparátom (KPI 1, KPI 2).</div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="font-mono text-emerald-400 text-[11px] font-semibold mb-1">Inkrement 2</div>
                  <div className="font-bold text-white mb-1">AI Deduplikácia &amp; Hlasy</div>
                  <div className="text-slate-400">Algoritmus &bdquo;1 záznam + 99 lajkov&ldquo; s GPS filtrom (KPI 3).</div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="font-mono text-emerald-400 text-[11px] font-semibold mb-1">Inkrement 3</div>
                  <div className="font-bold text-white mb-1">AI Kategorizácia fotografií</div>
                  <div className="text-slate-400">Automatické tagy #Cesty, #Osvetlenie, #Inklúzia (KPI 4).</div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="font-mono text-emerald-400 text-[11px] font-semibold mb-1">Inkrement 4</div>
                  <div className="font-bold text-white mb-1">Mestská Heatmapa a Priority</div>
                  <div className="text-slate-400">Geodashboard pre samosprávu a plánovanie výjazdov (KPI 5).</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SEKCIA 2: Kľúčové ukazovatele výkonnosti (KPI)                 */}
        {/* ------------------------------------------------------------- */}
        <section id="kpi-section" className="mt-16 pt-12 border-t border-slate-800">
          
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              Kvantifikácia úspechu projektu
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Kľúčové ukazovatele výkonnosti (KPI)
            </h2>
            
            {/* EXACT MANDATORY INTRO TEXT */}
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              &bdquo;Úspešnosť projektu Ideal City budeme hodnotiť pomocou 5 špecifických KPI, ktoré preveria rýchlosť používania aplikácie, kvalitu AI funkcií a prínos pre samosprávu.&ldquo;
            </p>
          </div>

          {/* 1. VIZUÁLNE KPI KARTY (Quick View) */}
          <div className="mb-12">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>Rýchly prehľad cieľových hodnôt (Quick View)</span>
              <span className="text-emerald-400 font-mono text-[11px]">5 kľúčových metrík</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {kpis.map((kpi) => {
                const IconComponent = kpi.icon;
                return (
                  <div
                    key={kpi.id}
                    className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 flex flex-col justify-between hover:border-slate-700 transition-all hover:-translate-y-0.5 shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono font-semibold text-slate-400">
                          {kpi.number}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-emerald-400">
                          <IconComponent className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                        {kpi.area}
                      </div>

                      <h3 className="text-sm font-bold text-white leading-snug mb-3">
                        {kpi.name}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80">
                      <div className="text-xl sm:text-2xl font-mono font-bold text-white tabular-nums">
                        {kpi.targetShort}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {kpi.targetSub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. PREHĽADNÁ A FORMÁTOVANÁ TABUĽKA (Pre screenshot / export do zadania) */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden">
            
            {/* Table Header Bar */}
            <div className="p-5 sm:p-6 bg-slate-950/80 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-400" />
                Oficiálna hodnotiaca tabuľka KPI
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Štruktúrovaná matica pre akademické vyhodnotenie a testovanie prototypu
              </p>
            </div>

            {/* Responsive Table Container */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[11px] tracking-wider font-mono">
                    <th className="py-4 px-5 sm:px-6 w-[22%]">KPI Názov &amp; Oblasť</th>
                    <th className="py-4 px-5 sm:px-6 w-[30%]">Čo presne meriame</th>
                    <th className="py-4 px-5 sm:px-6 w-[26%]">Cieľová hodnota</th>
                    <th className="py-4 px-5 sm:px-6 w-[22%]">Metóda merania / vyhodnotenia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {kpis.map((kpi) => (
                    <tr 
                      key={kpi.id} 
                      className="hover:bg-slate-800/40 transition-colors"
                    >
                      {/* Column 1: KPI Názov & Oblasť */}
                      <td className="py-4 px-5 sm:px-6 align-top">
                        <div className="font-mono text-emerald-400 text-xs font-semibold">
                          {kpi.number}
                        </div>
                        <div className="font-bold text-white mt-0.5">
                          {kpi.name}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-1">
                          Oblasť: <span className="text-slate-300 font-medium">{kpi.area}</span>
                        </div>
                      </td>

                      {/* Column 2: Čo presne meriame */}
                      <td className="py-4 px-5 sm:px-6 align-top text-slate-300 leading-relaxed">
                        {kpi.metric}
                      </td>

                      {/* Column 3: Cieľová hodnota */}
                      <td className="py-4 px-5 sm:px-6 align-top">
                        <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/90 text-slate-200">
                          <div className="font-semibold text-emerald-400 text-xs sm:text-sm">
                            {kpi.target}
                          </div>
                        </div>
                      </td>

                      {/* Column 4: Metóda merania / vyhodnotenia */}
                      <td className="py-4 px-5 sm:px-6 align-top text-slate-300 leading-relaxed">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{kpi.method}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer info */}
            <div className="p-4 sm:p-5 bg-slate-950/80 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Pripravené na overenie počas používateľského testovania v šprintoch</span>
              </div>
              <div className="font-mono text-slate-400 text-[11px]">
                Validované pre zadanie Ideal City (IDC)
              </div>
            </div>

          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SEKCIA 3: SWOT Analýza projektu (podľa vzorového návrhu)      */}
        {/* ------------------------------------------------------------- */}
        <SwotAnalysis />

        {/* Bottom Back Button */}
        <div className="mt-14 mb-6 flex justify-center">
          <button
            onClick={onBackToHome}
            className="px-6 py-3 text-xs font-semibold text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-emerald-500/10"
          >
            <span>Návrat na hlavnú stránku Ideal City</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
