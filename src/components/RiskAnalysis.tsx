import React, { useState } from 'react';
import {
  ArrowRight,
  Printer,
  Maximize2,
  Minimize2,
  ShieldAlert,
  ArrowUpDown,
  FileCheck2,
  BarChart3,
  Calendar,
} from 'lucide-react';

interface RiskAnalysisProps {
  onBackToHome: () => void;
  onNavigateToBusiness: () => void;
  onNavigateToModelKpi: () => void;
  onNavigateToGantt: () => void;
}

type PriorityFilter = 'all' | 'Kritická' | 'Vysoká';
type SortMode = 'id' | 'priority';

interface RiskItem {
  id: string;
  title: string;
  description: string;
  probability: number;
  impact: number;
  score: number;
  priorityLevel: 'Kritická' | 'Vysoká';
  mitigation: string;
  justification: string;
}

const RISK_ITEMS: RiskItem[] = [
  {
    id: 'R01',
    title: 'Chybné zlúčenie rôznych porúch',
    description:
      'AI môže zlúčiť dve susedné jamy alebo dve pokazené lampy do jedného podnetu. Jedna porucha zostane bez samostatnej evidencie a hlasy sa nesprávne spoja. Ohrozené KPI 3: ≥ 85 % detekcia duplicít a < 10 % chybných zlúčení.',
    probability: 4,
    impact: 5,
    score: 20,
    priorityLevel: 'Kritická',
    mitigation:
      'Porovnávať fotografiu, kategóriu a GPS spoločne. Pred pilotom testovať na ručne označených dvojiciach podnetov. Neisté zhody posielať administrátorovi; uchovať pôvodné záznamy a umožniť zrušenie zlúčenia.',
    justification:
      'Ohrozuje kľúčovú funkciu IDC: spoľahlivú evidenciu porúch bez duplicít.',
  },
  {
    id: 'R02',
    title: 'Nepresná alebo nedostupná poloha GPS',
    description:
      'V hustej zástavbe môže byť poloha nepresná; používateľ môže odmietnuť jej sprístupnenie. Bez náhradného postupu sa podnet neodošle alebo sa zobrazí na nesprávnom mieste, čo skomplikuje zásah aj deduplikáciu.',
    probability: 4,
    impact: 4,
    score: 16,
    priorityLevel: 'Kritická',
    mitigation:
      'Pred odoslaním zobraziť bod na mape a umožniť jeho posunutie. Pri nedostupnej polohe ponúknuť ručný výber miesta. Nízku presnosť označiť a takéto podnety nezlučovať automaticky bez ďalšieho overenia.',
    justification:
      'Poloha ovplyvňuje tepelnú mapu, vyhľadanie poruchy aj rozpoznanie duplicít.',
  },
  {
    id: 'R03',
    title: 'Zverejnenie osobných údajov na snímkach',
    description:
      'Na fotografiách určených pre verejnú mapu môžu zostať rozpoznateľné tváre alebo evidenčné čísla vozidiel. Ich zverejnenie môže narušiť súkromie a dôveru obyvateľov v platformu.',
    probability: 3,
    impact: 5,
    score: 15,
    priorityLevel: 'Vysoká',
    mitigation:
      'V prototype používať vopred anonymizované snímky. Pred verejným pilotom zaviesť rozmazanie citlivých oblastí. Kým nebude automatická kontrola overená, snímky pred zverejnením kontrolovať ručne. Obmedziť prístup k originálom a určiť lehotu uchovávania.',
    justification:
      'Aj ojedinelý incident môže mať vážne následky. Ochrana snímok je podmienkou verejného pilotu.',
  },
  {
    id: 'R04',
    title: 'Nezapojenie mestského koordinátora',
    description:
      'Mestská časť nemusí určiť pracovníka na preberanie podnetov a aktualizáciu stavov Prijaté → V riešení → Vyriešené. Hlásenia zostanú bez spätnej väzby a platforma nebude plniť sľub transparentného sledovania opráv.',
    probability: 3,
    impact: 5,
    score: 15,
    priorityLevel: 'Vysoká',
    mitigation:
      'Pred pilotom potvrdiť spoluprácu s jednou mestskou časťou a určiť koordinátora aj jeho zástupcu. Dohodnúť spôsob odovzdávania podnetov a interval aktualizácie stavov. Začať samostatným dashboardom a exportom CSV/JSON namiesto zložitej integrácie.',
    justification:
      'Technicky funkčná aplikácia bez účasti mesta nezabezpečí sledovanie riešenia podnetov.',
  },
  {
    id: 'R05',
    title: 'Nízke a nerovnomerné zapojenie obyvateľov',
    description:
      'Na začiatku môže byť hlásení málo a časť seniorov či ľudí s nižšou digitálnou gramotnosťou platformu nevyužije. Tepelná mapa zvýrazní aktívnejšie štvrte, nie nevyhnutne najzávažnejšie poruchy alebo bariéry dostupnosti.',
    probability: 4,
    impact: 4,
    score: 16,
    priorityLevel: 'Kritická',
    mitigation:
      'Pilot sústrediť na jednu mestskú časť a propagovať ho cez jej kanály a QR kódy. Rozhranie otestovať so seniormi a osobami so zdravotným znevýhodnením. Umožniť zápis offline podnetu úradníkom. Pri prioritách zohľadniť aj nebezpečnosť a dostupnosť, nielen hlasy.',
    justification:
      'Ohrozuje reprezentatívnosť mapy a cieľ #Inklúzia; malý počet hlasov nemusí znamenať malú závažnosť.',
  },
];

const PROBABILITY_LABELS: Record<number, string> = {
  1: '1 · veľmi nízka',
  2: '2 · nízka',
  3: '3 · stredná',
  4: '4 · vysoká',
  5: '5 · veľmi vysoká',
};

const IMPACT_LABELS: Record<number, string> = {
  1: '1 · minimálny',
  2: '2 · malý',
  3: '3 · výrazný',
  4: '4 · závažný',
  5: '5 · kritický',
};

function getMatrixCellClasses(score: number): string {
  if (score >= 16) {
    return 'bg-rose-500/15 border-rose-500/35 text-rose-300 print:bg-rose-50 print:border-rose-300 print:text-rose-800';
  }
  if (score >= 10) {
    return 'bg-amber-500/15 border-amber-500/35 text-amber-300 print:bg-amber-50 print:border-amber-300 print:text-amber-800';
  }
  if (score >= 5) {
    return 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300 print:bg-cyan-50 print:border-cyan-200 print:text-cyan-800';
  }
  return 'bg-slate-900/70 border-slate-800 text-slate-400 print:bg-slate-50 print:border-slate-200 print:text-slate-600';
}

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({
  onBackToHome,
  onNavigateToBusiness,
  onNavigateToModelKpi,
  onNavigateToGantt,
}) => {
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('id');
  const [selectedRiskId, setSelectedRiskId] = useState<string | null>(null);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  const filteredAndSortedRisks = RISK_ITEMS.filter((item) =>
    priorityFilter === 'all' ? true : item.priorityLevel === priorityFilter
  ).sort((a, b) => {
    if (sortMode === 'priority') {
      return b.score - a.score || a.id.localeCompare(b.id);
    }
    return a.id.localeCompare(b.id);
  });

  const criticalCount = RISK_ITEMS.filter((r) => r.priorityLevel === 'Kritická').length;
  const highCount = RISK_ITEMS.filter((r) => r.priorityLevel === 'Vysoká').length;
  const averageScore = (
    RISK_ITEMS.reduce((sum, r) => sum + r.score, 0) / RISK_ITEMS.length
  ).toFixed(1);

  const handlePrint = () => {
    window.print();
  };

  const handleToggleMatrixRisk = (riskId: string) => {
    setSelectedRiskId((prev) => (prev === riskId ? null : riskId));
    setPriorityFilter('all');
  };

  return (
    <div
      className={`py-12 md:py-16 bg-[#0B1120] text-slate-100 print:bg-white print:text-slate-900 print:py-4 ${
        presentationMode ? 'px-2' : ''
      }`}
    >
      <div
        className={`${
          presentationMode
            ? 'max-w-full px-4 sm:px-8'
            : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
        }`}
      >
        {/* Breadcrumb & Cross-Tab Helper */}
        {!presentationMode && (
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-800 print:hidden">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <button
                onClick={onBackToHome}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Ideal City
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-rose-400 font-semibold">Analýza rizík</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onNavigateToBusiness}
                className="text-xs text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-1"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Business Case &amp; Feasibility</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToModelKpi}
                className="text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-1"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Model, KPI &amp; SWOT</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToGantt}
                className="text-xs text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Harmonogram (Gantt)</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onBackToHome}
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <span>Návrat na prezentáciu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Header & Action Controls */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800 print:border-slate-300 print:mt-0">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3 print:text-slate-600">
              <span className="text-emerald-400 font-semibold print:text-emerald-700">
                Riadenie projektových rizík
              </span>
              <span aria-hidden="true">·</span>
              <span>5 špecifických rizík (R01–R05)</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Priorita R = P × I</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight text-balance print:text-slate-900">
              Analýza rizík – Ideal City (IDC)
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl print:text-slate-700">
              Identifikácia piatich kľúčových rizík špecifických pre prototyp a verejný pilot platformy Ideal City, vrátane hodnotenia pravdepodobnosti (P), dopadu (I), realistických opatrení a zdôvodnenia priority.
            </p>
          </div>

          {/* Interactive Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2.5 print:hidden shrink-0">
            <div className="flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800">
              <button
                onClick={() => {
                  setPriorityFilter('all');
                  setSelectedRiskId(null);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  priorityFilter === 'all'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Všetky (5)
              </button>
              <button
                onClick={() => {
                  setPriorityFilter('Kritická');
                  setSelectedRiskId(null);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  priorityFilter === 'Kritická'
                    ? 'bg-rose-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Kritická ({criticalCount})
              </button>
              <button
                onClick={() => {
                  setPriorityFilter('Vysoká');
                  setSelectedRiskId(null);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  priorityFilter === 'Vysoká'
                    ? 'bg-amber-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Vysoká ({highCount})
              </button>
            </div>

            <button
              onClick={() =>
                setSortMode((prev) => (prev === 'id' ? 'priority' : 'id'))
              }
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title="Prepnúť zoradenie tabuľky podľa ID alebo podľa priority"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {sortMode === 'id' ? 'Zoradenie: R01–R05' : 'Zoradenie: Priorita'}
              </span>
            </button>

            <button
              onClick={() => setPresentationMode(!presentationMode)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title="Prepnúť režim celej šírky pre screenshot do Microsoft Teams"
            >
              {presentationMode ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
              <span>{presentationMode ? 'Normálny pohľad' : 'Režim pre Teams'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition-colors flex items-center gap-1.5 shadow-sm whitespace-nowrap"
              title="Exportovať ako PDF alebo vytlačiť pre odovzdanie v Teams"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Tlač / PDF</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics & Scale Methodology Strip */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch print:mt-4">
          <div className="lg:col-span-8 rounded-2xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between print:bg-white print:border-slate-300">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3 print:text-emerald-700">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Metodika bodového hodnotenia a škály</span>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed print:text-slate-700">
              <p>
                <strong className="text-white print:text-slate-900">P = pravdepodobnosť:</strong>{' '}
                1 veľmi nízka, 2 nízka, 3 stredná, 4 vysoká, 5 veľmi vysoká.
              </p>
              <p>
                <strong className="text-white print:text-slate-900">I = dopad:</strong>{' '}
                1 minimálny, 2 malý, 3 výrazný, 4 závažný, 5 kritický.{' '}
                <strong className="text-white font-mono print:text-slate-900">
                  Priorita R = P × I.
                </strong>
              </p>
              <p className="text-slate-400 pt-1 print:text-slate-600">
                <strong className="text-slate-200 print:text-slate-900">Úrovne priority:</strong>{' '}
                <span className="font-mono tabular-nums">1–4</span> nízka ·{' '}
                <span className="font-mono tabular-nums">5–9</span> stredná ·{' '}
                <span className="font-mono tabular-nums text-amber-300 print:text-amber-800">
                  10–15 vysoká
                </span>{' '}
                ·{' '}
                <span className="font-mono tabular-nums text-rose-400 print:text-rose-700">
                  16–25 kritická
                </span>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-slate-900/80 border border-slate-800 p-6 grid grid-cols-3 gap-4 items-center print:bg-white print:border-slate-300">
            <div>
              <div className="text-xs text-slate-400 print:text-slate-600">Kritické</div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-rose-400 print:text-rose-700">
                {criticalCount}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 print:text-slate-600">
                R01, R02, R05
              </div>
            </div>
            <div className="border-l border-slate-800 pl-4 print:border-slate-300">
              <div className="text-xs text-slate-400 print:text-slate-600">Vysoké</div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-amber-400 print:text-amber-700">
                {highCount}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 print:text-slate-600">
                R03, R04
              </div>
            </div>
            <div className="border-l border-slate-800 pl-4 print:border-slate-300">
              <div className="text-xs text-slate-400 print:text-slate-600">Priemer R</div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-emerald-400 print:text-emerald-700">
                {averageScore}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 print:text-slate-600">
                z max. 25
              </div>
            </div>
          </div>
        </div>

        {/* Main Risk Register Table (Faithful to PDF) */}
        <section className="mt-8 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl print:bg-white print:border-slate-300 print:shadow-none">
          <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 print:border-slate-300">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
                Register rizík projektu Ideal City (R01 – R05)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5 print:text-slate-600">
                Kliknutím na riadok alebo bunku matice nižšie zvýrazníte konkrétne riziko.
              </p>
            </div>
            {selectedRiskId && (
              <button
                onClick={() => setSelectedRiskId(null)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium print:hidden"
              >
                Zrušiť výber ({selectedRiskId})
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[960px]">
              <thead>
                <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                  <th className="py-3.5 px-4 font-semibold w-16">ID</th>
                  <th className="py-3.5 px-4 font-semibold w-[28%]">
                    Opis rizika a možné následky
                  </th>
                  <th className="py-3.5 px-3 font-semibold text-center w-14">P</th>
                  <th className="py-3.5 px-3 font-semibold text-center w-14">I</th>
                  <th className="py-3.5 px-4 font-semibold w-[31%]">
                    Stratégia riešenia / reakcia
                  </th>
                  <th className="py-3.5 px-4 font-semibold w-[22%]">
                    Priorita a zdôvodnenie
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                {filteredAndSortedRisks.map((risk) => {
                  const isSelected = selectedRiskId === risk.id;
                  const isCritical = risk.priorityLevel === 'Kritická';

                  return (
                    <tr
                      key={risk.id}
                      onClick={() =>
                        setSelectedRiskId((prev) =>
                          prev === risk.id ? null : risk.id
                        )
                      }
                      className={`align-top transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500/10 print:bg-emerald-50'
                          : 'hover:bg-slate-900/70'
                      }`}
                    >
                      {/* ID */}
                      <td className="py-5 px-4 font-mono tabular-nums font-bold text-cyan-300 whitespace-nowrap print:text-cyan-800">
                        {risk.id}
                      </td>

                      {/* Opis rizika a možné následky */}
                      <td className="py-5 px-4 leading-relaxed">
                        <div className="font-bold text-white text-sm mb-1.5 print:text-slate-900">
                          {risk.title}
                        </div>
                        <p className="text-slate-300 print:text-slate-700">
                          {risk.description}
                        </p>
                      </td>

                      {/* P */}
                      <td
                        className="py-5 px-3 text-center font-mono tabular-nums font-bold text-white print:text-slate-900"
                        title={PROBABILITY_LABELS[risk.probability]}
                      >
                        {risk.probability}
                      </td>

                      {/* I */}
                      <td
                        className="py-5 px-3 text-center font-mono tabular-nums font-bold text-white print:text-slate-900"
                        title={IMPACT_LABELS[risk.impact]}
                      >
                        {risk.impact}
                      </td>

                      {/* Stratégia riešenia */}
                      <td className="py-5 px-4 text-slate-200 leading-relaxed print:text-slate-800">
                        {risk.mitigation}
                      </td>

                      {/* Priorita a zdôvodnenie */}
                      <td className="py-5 px-4 leading-relaxed">
                        <div
                          className={`font-bold text-sm font-mono tabular-nums ${
                            isCritical
                              ? 'text-rose-400 print:text-rose-700'
                              : 'text-amber-300 print:text-amber-700'
                          }`}
                        >
                          {risk.priorityLevel} · {risk.score}
                        </div>
                        <div className="font-mono tabular-nums text-xs text-slate-400 mt-0.5 mb-1.5 print:text-slate-600">
                          {risk.probability} × {risk.impact} = {risk.score}
                        </div>
                        <p className="text-slate-300 text-xs print:text-slate-700">
                          {risk.justification}
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Methodological Footer Note from PDF */}
          <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-800 text-xs text-slate-400 space-y-1 leading-relaxed print:bg-slate-50 print:border-slate-300 print:text-slate-600">
            <p>
              <strong className="text-slate-300 print:text-slate-800">
                Počet identifikovaných rizík: 5.
              </strong>{' '}
              Hodnotenia sú predbežné expertné odhady pred zavedením opatrení, nie výsledky pilotného testovania.
            </p>
            <p>
              <strong className="text-slate-300 print:text-slate-800">Rozsah:</strong>{' '}
              prototyp a následný pilot.{' '}
              <strong className="text-slate-300 print:text-slate-800">Podklad:</strong>{' '}
              dokumentácia Ideal City (IDC) – Business Case &amp; Analýza uskutočniteľnosti. Opatrenia a bodové hodnotenia sú návrhom analýzy.
            </p>
          </div>
        </section>

        {/* Interactive 5x5 Risk Matrix Visualization */}
        <section className="mt-10 rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 print:bg-white print:border-slate-300 print:mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-800 print:border-slate-300">
            <div>
              <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider print:text-cyan-700">
                Vizuálna matica rizík (5 × 5)
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 print:text-slate-900">
                Rozloženie rizík podľa pravdepodobnosti (P) a dopadu (I)
              </h2>
            </div>
            <div className="text-xs text-slate-400 print:text-slate-600">
              Os Y: Pravdepodobnosť (P) · Os X: Dopad (I)
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <div className="min-w-[620px]">
              {/* Column headers (Impact 1..5) */}
              <div className="grid grid-cols-6 gap-2 mb-2 text-center text-xs font-mono text-slate-400 print:text-slate-600">
                <div className="text-left pl-2 font-sans font-semibold">P \ I</div>
                {[1, 2, 3, 4, 5].map((impact) => (
                  <div key={impact} className="font-semibold text-slate-300 print:text-slate-800">
                    I = {impact}
                  </div>
                ))}
              </div>

              {/* Rows (Probability 5 down to 1) */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((prob) => (
                  <div key={prob} className="grid grid-cols-6 gap-2 items-stretch">
                    <div className="flex items-center px-2 text-xs font-mono font-semibold text-slate-300 print:text-slate-800">
                      P = {prob}
                    </div>
                    {[1, 2, 3, 4, 5].map((impact) => {
                      const score = prob * impact;
                      const cellRisks = RISK_ITEMS.filter(
                        (r) => r.probability === prob && r.impact === impact
                      );
                      const cellClasses = getMatrixCellClasses(score);

                      return (
                        <div
                          key={`${prob}-${impact}`}
                          className={`min-h-[60px] rounded-lg border p-2 flex flex-col justify-between ${cellClasses}`}
                        >
                          <div className="text-[11px] font-mono tabular-nums opacity-75 text-right">
                            {score}
                          </div>
                          {cellRisks.length > 0 ? (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {cellRisks.map((r) => (
                                <button
                                  key={r.id}
                                  onClick={() => handleToggleMatrixRisk(r.id)}
                                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono font-bold transition-colors ${
                                    selectedRiskId === r.id
                                      ? 'bg-emerald-400 text-slate-950'
                                      : 'bg-slate-950/80 text-white hover:bg-slate-900 border border-slate-700 print:bg-white print:text-slate-900 print:border-slate-400'
                                  }`}
                                  title={`${r.id}: ${r.title}`}
                                >
                                  {r.id}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="h-4" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
