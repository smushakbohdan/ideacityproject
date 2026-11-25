import React, { useState } from 'react';
import {
  ArrowRight,
  Printer,
  Maximize2,
  Minimize2,
  Coins,
  TrendingDown,
  TrendingUp,
  Calculator,
  AlertTriangle,
  FileCheck2,
  ShieldAlert,
  BarChart3,
  Calendar,
} from 'lucide-react';

interface FinancialAnalysisProps {
  onBackToHome: () => void;
  onNavigateToModelKpi: () => void;
  onNavigateToGantt: () => void;
  onNavigateToBusiness: () => void;
  onNavigateToRisks: () => void;
}

type ExpenseFilter = 'all' | 'jednorazový' | 'pravidelný';

interface ExpenseItem {
  number: number;
  name: string;
  type: 'jednorazový' | 'pravidelný';
  method: 'priamy' | 'nepriamy';
  amount: number;
  assumption: string;
}

interface RevenueItem {
  number: number;
  source: string;
  kind: 'tržby' | 'externé financovanie' | 'vlastné financovanie';
  amount: number;
  assumption: string;
}

interface AssumptionRow {
  parameter: string;
  value: string;
  justification: string;
}

const ONE_TIME_EXPENSES: ExpenseItem[] = [
  {
    number: 1,
    name: 'Vývoj MVP (frontend, backend, admin panel pre mesto, mapa)',
    type: 'jednorazový',
    method: 'priamy',
    amount: 6000,
    assumption: '≈ 400 h × 15 €/h (študentská/brigádnická sadzba); pri komerčnom dodávateľovi 3–4× viac.',
  },
  {
    number: 2,
    name: 'AI modul (detekcia duplicít, tepelná mapa) – návrh a ladenie',
    type: 'jednorazový',
    method: 'priamy',
    amount: 1500,
    assumption: 'Detekcia duplicít a tepelná mapa (návrh logiky, testovanie a ladenie).',
  },
  {
    number: 3,
    name: 'Právne služby (GDPR, zmluvy, podmienky používania)',
    type: 'jednorazový',
    method: 'nepriamy',
    amount: 800,
    assumption: 'GDPR, zmluvy pre samosprávy a podmienky používania platformy.',
  },
  {
    number: 4,
    name: 'Pilotné nasadenie a zaškolenie v 1 meste',
    type: 'jednorazový',
    method: 'priamy',
    amount: 500,
    assumption: '1 pilotné mesto (pilot v mes. 4–6 bez poplatku za predplatné).',
  },
  {
    number: 5,
    name: 'Branding a webová prezentácia',
    type: 'jednorazový',
    method: 'nepriamy',
    amount: 400,
    assumption: 'Logo a prezentačný web projektu.',
  },
];

const RECURRING_EXPENSES: ExpenseItem[] = [
  {
    number: 6,
    name: 'Cloud hosting a databáza',
    type: 'pravidelný',
    method: 'priamy',
    amount: 720,
    assumption: '60 €/mes. × 12 mes. – malé zaťaženie (stovky hlásení mesačne), lacný cloudový tarif.',
  },
  {
    number: 7,
    name: 'AI API a mapové podklady',
    type: 'pravidelný',
    method: 'priamy',
    amount: 840,
    assumption: '70 €/mes. × 12 mes. – embeddingy na detekciu duplicít + mapové dlaždice.',
  },
  {
    number: 8,
    name: 'Údržba a podpora (h/mes. × sadzba)',
    type: 'pravidelný',
    method: 'priamy',
    amount: 3600,
    assumption: '20 h/mes. × 15 €/h × 12 mes. (študentská/brigádnická sadzba; postačuje pre 1–4 mestá).',
  },
  {
    number: 9,
    name: 'Marketing a predaj (ukážky pre mestá, konferencie, LinkedIn)',
    type: 'pravidelný',
    method: 'nepriamy',
    amount: 1800,
    assumption: '150 €/mes. × 12 mes. – ukážky pre mestá, konferencie, LinkedIn.',
  },
  {
    number: 10,
    name: 'Účtovníctvo, doména, nástroje, poistenie',
    type: 'pravidelný',
    method: 'nepriamy',
    amount: 960,
    assumption: '80 €/mes. × 12 mes. – paušálne prevádzkové náklady.',
  },
];

const REVENUE_ITEMS: RevenueItem[] = [
  {
    number: 1,
    source: 'Predplatné samospráv (SaaS)',
    kind: 'tržby',
    amount: 2400,
    assumption: '12 platených zákazníkomesiacov × 200 €/mes. (1 mesto v mes. 7–8, 2 v mes. 9–10, 3 v mes. 11–12; pilot v mes. 4–6 zadarmo).',
  },
  {
    number: 2,
    source: 'Jednorazový poplatok za nasadenie',
    kind: 'tržby',
    amount: 1500,
    assumption: '3 nové nasadenia × 500 €/mesto (import mapových dát, nastavenie kategórií, zaškolenie úradníkov).',
  },
  {
    number: 3,
    source: 'Grant / inkubátor / súťaž pre startupy',
    kind: 'externé financovanie',
    amount: 10000,
    assumption: 'Typická podpora pre študentské startupy; zdroj NIE JE istý.',
  },
  {
    number: 4,
    source: 'Vlastné zdroje tímu',
    kind: 'vlastné financovanie',
    amount: 3500,
    assumption: 'Predpoklad – upraviť podľa reálneho vkladu tímu.',
  },
];

const ASSUMPTION_ROWS: AssumptionRow[] = [
  {
    parameter: 'Platené zákazníkomesiace (SaaS)',
    value: '12',
    justification:
      '1 mesto v mes. 7–8, 2 v mes. 9–10, 3 v mes. 11–12 → 2+4+6 = 12; pilot (mes. 4–6) je zadarmo',
  },
  {
    parameter: 'Priemerná cena predplatného (€/mes.)',
    value: '200',
    justification:
      'Menšie mestá 150 €, stredné 300 €; občania platformu používajú zadarmo',
  },
  {
    parameter: 'Počet nových nasadení (mestá)',
    value: '3',
    justification: 'Tri platiace mestá do konca roka',
  },
  {
    parameter: 'Poplatok za nasadenie (€/mesto)',
    value: '500',
    justification: 'Import mapových dát, nastavenie kategórií, zaškolenie úradníkov',
  },
  {
    parameter: 'Hosting a databáza (€/mes.)',
    value: '60',
    justification: 'Malé zaťaženie (stovky hlásení mesačne), lacný cloudový tarif',
  },
  {
    parameter: 'AI API a mapové podklady (€/mes.)',
    value: '70',
    justification: 'Embeddingy na detekciu duplicít + mapové dlaždice',
  },
  {
    parameter: 'Údržba a podpora (h/mes.)',
    value: '20',
    justification: 'Postačuje pre 1–4 mestá',
  },
  {
    parameter: 'Hodinová sadzba (€/h)',
    value: '15',
    justification: 'Študentská/brigádnická sadzba',
  },
  {
    parameter: 'Marketing a predaj (€/mes.)',
    value: '150',
    justification: 'Ukážky pre mestá, konferencie, LinkedIn',
  },
  {
    parameter: 'Účtovníctvo, doména, nástroje, poistenie (€/mes.)',
    value: '80',
    justification: 'Paušálne prevádzkové náklady',
  },
  {
    parameter: 'Počet mesiacov',
    value: '12',
    justification: 'Obdobie analýzy',
  },
  {
    parameter: 'Grant / inkubátor / súťaž (€)',
    value: '10 000',
    justification: 'Typická podpora pre študentské startupy; zdroj NIE JE istý',
  },
  {
    parameter: 'Vlastné zdroje tímu (€)',
    value: '3 500',
    justification: 'Predpoklad – upraviť podľa reálneho vkladu tímu',
  },
  {
    parameter: 'Vývoj MVP (€)',
    value: '6 000',
    justification: '≈ 400 h × 15 €/h; pri komerčnom dodávateľovi 3–4× viac',
  },
  {
    parameter: 'AI modul – návrh a ladenie (€)',
    value: '1 500',
    justification: 'Detekcia duplicít a tepelná mapa',
  },
  {
    parameter: 'Právne služby (€)',
    value: '800',
    justification: 'GDPR, zmluvy, podmienky používania',
  },
  {
    parameter: 'Pilotné nasadenie a zaškolenie (€)',
    value: '500',
    justification: '1 pilotné mesto',
  },
  {
    parameter: 'Branding a web (€)',
    value: '400',
    justification: 'Logo, prezentačný web',
  },
];

const ONE_TIME_SUBTOTAL = 9200;
const RECURRING_SUBTOTAL = 7920;
const TOTAL_EXPENSES = 17120;
const SALES_REVENUE = 3900;
const TOTAL_FUNDING_AND_REVENUE = 17400;
const SALES_RESULT = SALES_REVENUE - TOTAL_EXPENSES; // -13 220 €
const NET_RESULT_WITH_FUNDING = TOTAL_FUNDING_AND_REVENUE - TOTAL_EXPENSES; // +280 €
const ANNUAL_SAAS_PER_CITY = 2400; // 200 €/mes. × 12
const BREAK_EVEN_CITIES = 4; // Math.ceil(7920 / 2400) = 4

function formatEur(value: number, showPlus = false): string {
  const absFormatted = Math.abs(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (value < 0) return `-${absFormatted} €`;
  if (showPlus && value > 0) return `+${absFormatted} €`;
  return `${absFormatted} €`;
}

export const FinancialAnalysis: React.FC<FinancialAnalysisProps> = ({
  onBackToHome,
  onNavigateToModelKpi,
  onNavigateToGantt,
  onNavigateToBusiness,
  onNavigateToRisks,
}) => {
  const [expenseFilter, setExpenseFilter] = useState<ExpenseFilter>('all');
  const [simulatedCities, setSimulatedCities] = useState<number>(BREAK_EVEN_CITIES);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  const showOneTime = expenseFilter === 'all' || expenseFilter === 'jednorazový';
  const showRecurring = expenseFilter === 'all' || expenseFilter === 'pravidelný';

  const simulatedAnnualSaaS = simulatedCities * ANNUAL_SAAS_PER_CITY;
  const simulatedOperationalBalance = simulatedAnnualSaaS - RECURRING_SUBTOTAL;
  const isSelfSustaining = simulatedOperationalBalance >= 0;

  const handlePrint = () => {
    window.print();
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
        {/* Breadcrumb & Cross-Tab Navigation */}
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
              <span className="text-emerald-400 font-semibold">Finančná analýza</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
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
                onClick={onNavigateToBusiness}
                className="text-xs text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-1"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Business Case &amp; Feasibility</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToRisks}
                className="text-xs text-rose-300 hover:text-rose-200 transition-colors flex items-center gap-1"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Analýza rizík</span>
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

        {/* Page Title & Action Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800 print:border-slate-300 print:mt-0">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3 print:text-slate-600">
              <span className="text-emerald-400 font-semibold print:text-emerald-700">
                Finančný plán a udržateľnosť
              </span>
              <span aria-hidden="true">·</span>
              <span>Obdobie: 12 mesiacov (1. rok)</span>
              <span aria-hidden="true">·</span>
              <span>Všetky sumy v EUR</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight text-balance print:text-slate-900">
              Finančná analýza projektu Ideal City (IDC) – 12 mesiacov
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl print:text-slate-700">
              Realistický rozpočet 10 položiek výdavkov (jednorazových aj pravidelných), 4 zdrojov príjmov a financovania a vyhodnotenie bodu zvratu (break-even) pre dlhodobú sebestačnosť projektu.
            </p>
          </div>

          {/* Toolbar Actions */}
          <div className="flex flex-wrap items-center gap-2.5 print:hidden shrink-0">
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
              title="Exportovať prehľadné tabuľky ako PDF pre odovzdanie v Teams"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Tlač / PDF</span>
            </button>
          </div>
        </div>

        {/* Executive KPI Summary Strip (4 key numbers) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:mt-4 print:grid-cols-4">
          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Výdavky spolu (12 mes.)
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-white print:text-slate-900">
              {formatEur(TOTAL_EXPENSES)}
            </div>
            <div className="mt-1.5 text-xs font-mono tabular-nums text-slate-400 print:text-slate-600">
              9 200 € jednoraz. · 7 920 € pravid.
            </div>
          </div>

          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Výsledok len z predaja
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-rose-400 print:text-rose-700">
              {formatEur(SALES_RESULT)}
            </div>
            <div className="mt-1.5 text-xs font-mono tabular-nums text-slate-400 print:text-slate-600">
              Tržby {formatEur(SALES_REVENUE)} (1. rok stratový)
            </div>
          </div>

          <div className="rounded-xl bg-slate-900/80 border border-emerald-500/35 p-5 print:bg-emerald-50 print:border-emerald-600">
            <div className="text-xs text-slate-400 print:text-slate-700">
              Výsledok vrátane financovania
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-emerald-400 print:text-emerald-700">
              {formatEur(NET_RESULT_WITH_FUNDING, true)}
            </div>
            <div className="mt-1.5 text-xs font-mono tabular-nums text-slate-400 print:text-slate-700">
              Zdroje spolu {formatEur(TOTAL_FUNDING_AND_REVENUE)}
            </div>
          </div>

          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Bod zvratu (Break-even)
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-cyan-400 print:text-cyan-800">
              4 mestá
            </div>
            <div className="mt-1.5 text-xs font-mono tabular-nums text-slate-400 print:text-slate-600">
              9 600 €/rok &gt; 7 920 € pravid. náklady
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 1. VÝDAVKY PROJEKTU                                               */}
        {/* ================================================================= */}
        <section className="mt-10 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl print:bg-white print:border-slate-300 print:shadow-none print:mt-6">
          <div className="px-6 py-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:border-slate-300">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 uppercase tracking-wider print:text-rose-700">
                <TrendingDown className="w-4 h-4 shrink-0" />
                <span>Sekcia 1 · Nákladová štruktúra (10 položiek)</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 print:text-slate-900">
                1. Výdavky projektu (12 mesiacov)
              </h2>
            </div>

            {/* Expense Filter Tabs */}
            <div className="flex items-center p-1 rounded-lg bg-slate-950/70 border border-slate-800 print:hidden">
              <button
                onClick={() => setExpenseFilter('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  expenseFilter === 'all'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Všetky (10)
              </button>
              <button
                onClick={() => setExpenseFilter('jednorazový')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  expenseFilter === 'jednorazový'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Jednorazové
              </button>
              <button
                onClick={() => setExpenseFilter('pravidelný')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  expenseFilter === 'pravidelný'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Pravidelné
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                  <th className="py-3.5 px-4 font-semibold w-12 text-center">#</th>
                  <th className="py-3.5 px-4 font-semibold w-[36%]">Položka</th>
                  <th className="py-3.5 px-4 font-semibold w-32">Typ</th>
                  <th className="py-3.5 px-4 font-semibold w-28">Spôsob</th>
                  <th className="py-3.5 px-4 font-semibold">Predpoklad / Zdôvodnenie</th>
                  <th className="py-3.5 px-5 font-semibold text-right w-32">Suma (€)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                {showOneTime && (
                  <>
                    {ONE_TIME_EXPENSES.map((item) => (
                      <tr key={item.number} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-3.5 px-4 text-center font-mono tabular-nums text-slate-400 print:text-slate-600">
                          {item.number}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-white print:text-slate-900">
                          {item.name}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 print:text-slate-700">
                          {item.type}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 print:text-slate-700">
                          {item.method}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400 text-xs leading-relaxed print:text-slate-600">
                          {item.assumption}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono tabular-nums font-semibold text-white whitespace-nowrap print:text-slate-900">
                          {formatEur(item.amount)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-900/90 font-semibold print:bg-slate-100">
                      <td className="py-3.5 px-4" />
                      <td colSpan={4} className="py-3.5 px-4 text-slate-200 print:text-slate-900">
                        Medzisúčet jednorazové
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums text-amber-300 whitespace-nowrap print:text-slate-900">
                        {formatEur(ONE_TIME_SUBTOTAL)}
                      </td>
                    </tr>
                  </>
                )}

                {showRecurring && (
                  <>
                    {RECURRING_EXPENSES.map((item) => (
                      <tr key={item.number} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-3.5 px-4 text-center font-mono tabular-nums text-slate-400 print:text-slate-600">
                          {item.number}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-white print:text-slate-900">
                          {item.name}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 print:text-slate-700">
                          {item.type}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 print:text-slate-700">
                          {item.method}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400 text-xs leading-relaxed print:text-slate-600">
                          {item.assumption}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono tabular-nums font-semibold text-white whitespace-nowrap print:text-slate-900">
                          {formatEur(item.amount)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-900/90 font-semibold print:bg-slate-100">
                      <td className="py-3.5 px-4" />
                      <td colSpan={4} className="py-3.5 px-4 text-slate-200 print:text-slate-900">
                        Medzisúčet pravidelné (660 €/mes. × 12 mesiacov)
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums text-cyan-300 whitespace-nowrap print:text-slate-900">
                        {formatEur(RECURRING_SUBTOTAL)}
                      </td>
                    </tr>
                  </>
                )}

                {expenseFilter === 'all' && (
                  <tr className="bg-rose-500/10 font-bold border-t-2 border-slate-700 print:bg-slate-200 print:border-slate-400">
                    <td className="py-4 px-4" />
                    <td colSpan={4} className="py-4 px-4 text-white tracking-wide print:text-slate-900">
                      VÝDAVKY SPOLU
                    </td>
                    <td className="py-4 px-5 text-right font-mono tabular-nums text-base text-rose-300 whitespace-nowrap print:text-slate-900">
                      {formatEur(TOTAL_EXPENSES)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. PRÍJMY A ZDROJE FINANCOVANIA + 3. FINANČNÉ HODNOTENIE          */}
        {/* ================================================================= */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch print:mt-6">
          {/* 2. Príjmy a zdroje financovania */}
          <section className="lg:col-span-7 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl flex flex-col justify-between print:bg-white print:border-slate-300 print:shadow-none">
            <div>
              <div className="px-6 py-5 border-b border-slate-800 print:border-slate-300">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider print:text-emerald-700">
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span>Sekcia 2 · Zdroje krytia</span>
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-1 print:text-slate-900">
                  2. Príjmy a zdroje financovania
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                      <th className="py-3 px-4 font-semibold w-10 text-center">#</th>
                      <th className="py-3 px-4 font-semibold">Zdroj</th>
                      <th className="py-3 px-3 font-semibold w-40">Druh</th>
                      <th className="py-3 px-5 font-semibold text-right w-28">Suma (€)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                    {REVENUE_ITEMS.map((item) => (
                      <tr key={item.number} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-4 px-4 text-center font-mono tabular-nums text-slate-400 align-top print:text-slate-600">
                          {item.number}
                        </td>
                        <td className="py-4 px-4 align-top">
                          <div className="font-semibold text-white print:text-slate-900">
                            {item.source}
                          </div>
                          <div className="text-xs text-slate-400 mt-1 leading-relaxed print:text-slate-600">
                            {item.assumption}
                          </div>
                        </td>
                        <td className="py-4 px-3 text-slate-300 align-top whitespace-nowrap print:text-slate-700">
                          {item.kind}
                        </td>
                        <td className="py-4 px-5 text-right font-mono tabular-nums font-semibold text-emerald-300 align-top whitespace-nowrap print:text-slate-900">
                          {formatEur(item.amount)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-emerald-500/10 font-bold border-t-2 border-slate-700 print:bg-emerald-50 print:border-slate-400">
                      <td className="py-4 px-4" />
                      <td colSpan={2} className="py-4 px-4 text-white print:text-slate-900">
                        PRÍJMY A FINANCOVANIE SPOLU
                      </td>
                      <td className="py-4 px-5 text-right font-mono tabular-nums text-base text-emerald-400 whitespace-nowrap print:text-emerald-800">
                        {formatEur(TOTAL_FUNDING_AND_REVENUE)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 3. Finančné hodnotenie */}
          <section className="lg:col-span-5 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl flex flex-col justify-between print:bg-white print:border-slate-300 print:shadow-none">
            <div>
              <div className="px-6 py-5 border-b border-slate-800 print:border-slate-300">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider print:text-cyan-700">
                  <Coins className="w-4 h-4 shrink-0" />
                  <span>Sekcia 3 · Súhrnná bilancia</span>
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-1 print:text-slate-900">
                  3. Finančné hodnotenie
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                      <th className="py-3 px-5 font-semibold">Ukazovateľ</th>
                      <th className="py-3 px-5 font-semibold text-right w-32">Hodnota</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                    <tr>
                      <td className="py-3.5 px-5 text-slate-300 print:text-slate-700">
                        Výdavky spolu
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums font-semibold text-white whitespace-nowrap print:text-slate-900">
                        {formatEur(TOTAL_EXPENSES)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 text-slate-300 print:text-slate-700">
                        Príjmy z predaja (bez grantu a vlastných zdrojov)
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums font-semibold text-white whitespace-nowrap print:text-slate-900">
                        {formatEur(SALES_REVENUE)}
                      </td>
                    </tr>
                    <tr className="bg-rose-500/10 print:bg-rose-50">
                      <td className="py-3.5 px-5 font-bold text-white print:text-slate-900">
                        Výsledok len z predaja
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums font-bold text-rose-400 whitespace-nowrap print:text-rose-700">
                        {formatEur(SALES_RESULT)}
                      </td>
                    </tr>
                    <tr className="bg-emerald-500/10 print:bg-emerald-50">
                      <td className="py-3.5 px-5 font-bold text-white print:text-slate-900">
                        Výsledok vrátane grantu a vlastných zdrojov
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums font-bold text-emerald-400 whitespace-nowrap print:text-emerald-700">
                        {formatEur(NET_RESULT_WITH_FUNDING, true)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 text-slate-300 print:text-slate-700">
                        Počet platiacich miest na pokrytie pravidelných nákladov (break-even)
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums font-bold text-cyan-300 whitespace-nowrap print:text-cyan-800">
                        4 mestá
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 text-slate-300 print:text-slate-700">
                        Ročné pravidelné tržby pri 4 platiacich mestách
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums font-bold text-emerald-300 whitespace-nowrap print:text-emerald-800">
                        9 600 €
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-950/50 border-t border-slate-800 text-[11px] font-mono tabular-nums text-slate-400 print:bg-slate-50 print:border-slate-300 print:text-slate-600">
              Výpočet break-even: 7 920 € / 2 400 € za mesto = 3,3 → 4 platiace mestá
            </div>
          </section>
        </div>

        {/* ================================================================= */}
        {/* ZÁVER + INTERAKTÍVNY SIMULÁTOR SEBESTAČNOSTI (2. ROK)             */}
        {/* ================================================================= */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch print:mt-6">
          {/* Záver (verbatim z dokumentu + riziká) */}
          <section className="lg:col-span-7 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 flex flex-col justify-between print:bg-white print:border-slate-300">
            <div>
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 print:text-emerald-700">
                Záverečné finančné zhodnotenie
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-4 print:text-slate-900">
                Záver a dlhodobá finančná udržateľnosť
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4 print:text-slate-800">
                V prvom roku je projekt stratový (výsledok len z predaja{' '}
                <span className="font-mono tabular-nums font-semibold text-rose-400 print:text-rose-700">
                  -13 220 €
                </span>
                ) a bez externého financovania neudržateľný – straty z predaja kryje grant (
                <span className="font-mono tabular-nums">10 000 €</span>) a vlastné zdroje tímu (
                <span className="font-mono tabular-nums">3 500 €</span>), čím sa prvý rok uzatvára s miernym prebytkom{' '}
                <span className="font-mono tabular-nums font-semibold text-emerald-400 print:text-emerald-700">
                  +280 €
                </span>
                .
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed print:text-slate-700">
                Pravidelné ročné náklady (
                <span className="font-mono tabular-nums">7 920 €</span>) pokryjú približne{' '}
                <strong className="text-white print:text-slate-900">4 platiace mestá</strong>{' '}
                (ročné pravidelné tržby{' '}
                <span className="font-mono tabular-nums">9 600 €</span>), ktoré chceme dosiahnuť na konci prvého roka, takže od druhého roka by mal byť projekt finančne sebestačný.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 print:border-slate-300">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-2 print:text-amber-700">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Hlavné finančné riziká</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 print:text-slate-700">
                <div>1. Neúspech pri získaní grantu (10 000 €)</div>
                <div>2. Dlhý predajný cyklus samospráv</div>
                <div>3. Rast variabilných nákladov na AI a mapy</div>
              </div>
            </div>
          </section>

          {/* Interactive Break-Even Model for Year 2 */}
          <section className="lg:col-span-5 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 flex flex-col justify-between print:hidden">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                <Calculator className="w-4 h-4 shrink-0" />
                <span>Interaktívny model 2. roka (Break-even)</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Prevádzková bilancia podľa počtu platiacich miest
              </h3>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                Overte si, ako počet samospráv na SaaS predplatnom (200 €/mes. = 2 400 €/rok) pokrýva pravidelné ročné náklady (7 920 €).
              </p>

              <div className="mt-6">
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="cities-slider" className="text-xs font-medium text-slate-300">
                    Počet platiacich miest
                  </label>
                  <span className="font-mono tabular-nums text-xl font-bold text-emerald-400">
                    {simulatedCities}{' '}
                    {simulatedCities === 1 ? 'mesto' : simulatedCities < 5 ? 'mestá' : 'miest'}
                  </span>
                </div>
                <input
                  id="cities-slider"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={simulatedCities}
                  onChange={(e) => setSimulatedCities(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-500 mt-1">
                  <span>1</span>
                  <span>4 (break-even)</span>
                  <span>10</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Ročné SaaS tržby ({simulatedCities} × 2 400 €)</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {formatEur(simulatedAnnualSaaS)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Ročné pravidelné výdavky</span>
                <span className="font-mono tabular-nums font-semibold text-slate-300">
                  {formatEur(RECURRING_SUBTOTAL)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-800/80 text-sm font-bold">
                <span className="text-white">Prevádzkový výsledok (2. rok)</span>
                <span
                  className={`font-mono tabular-nums ${
                    isSelfSustaining ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatEur(simulatedOperationalBalance, true)}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 pt-1">
                {isSelfSustaining
                  ? 'Stav: Sebestačný chod – pravidelné tržby plne pokrývajú prevádzkové náklady.'
                  : 'Stav: Pod bodom zvratu – prevádzka stále vyžaduje dofinancovanie.'}
              </div>
            </div>
          </section>
        </div>

        {/* ================================================================= */}
        {/* 4. PREDPOKLADY A VSTUPNÉ HODNOTY (18 parametrov)                  */}
        {/* ================================================================= */}
        <section className="mt-10 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl print:bg-white print:border-slate-300 print:shadow-none print:mt-6">
          <div className="px-6 py-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 print:border-slate-300">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider print:text-blue-700">
                <FileCheck2 className="w-4 h-4 shrink-0" />
                <span>Sekcia 4 · Zdrojový list „Predpoklady“</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 print:text-slate-900">
                4. Predpoklady a vstupné hodnoty
              </h2>
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-400 print:text-slate-600">
              18 vstupných parametrov · základ pre výpočty 1.–3.
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                  <th className="py-3.5 px-5 font-semibold w-[36%]">Parameter</th>
                  <th className="py-3.5 px-4 font-semibold text-right w-28">Hodnota</th>
                  <th className="py-3.5 px-5 font-semibold">Zdôvodnenie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                {ASSUMPTION_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                    <td className="py-3 px-5 font-medium text-white print:text-slate-900">
                      {row.parameter}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-cyan-300 whitespace-nowrap print:text-blue-700">
                      {row.value}
                    </td>
                    <td className="py-3 px-5 text-slate-300 leading-relaxed print:text-slate-700">
                      {row.justification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
