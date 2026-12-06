import React, { useState } from 'react';
import {
  ArrowRight,
  Printer,
  Maximize2,
  Minimize2,
  MessageSquare,
  Users,
  Globe,
  Table2,
  BarChart3,
  Calendar,
  FileCheck2,
  ShieldAlert,
  Coins,
} from 'lucide-react';

interface CommunicationPlanProps {
  onBackToHome: () => void;
  onNavigateToModelKpi: () => void;
  onNavigateToGantt: () => void;
  onNavigateToBusiness: () => void;
  onNavigateToRisks: () => void;
  onNavigateToFinancial: () => void;
}

type StakeholderId = 'team' | 'city' | 'mentor' | 'grant';
type MatrixFilter = 'all' | StakeholderId;

interface StakeholderItem {
  id: StakeholderId;
  name: string;
  subtitle?: string;
  shortLabel: string;
  role: string;
  importance: 'Vysoký' | 'Stredný';
  interest: string;
}

interface ExternalChannelItem {
  title: string;
  description: string;
  tier: 'Primárny' | 'Sekundárny';
}

interface CommunicationMatrixRow {
  stakeholderId: StakeholderId;
  stakeholder: string;
  subject: string;
  formAndTool: string;
  frequency: string;
  owner: string;
  purpose: string;
}

const STAKEHOLDERS: StakeholderItem[] = [
  {
    id: 'team',
    name: 'Projektový tím',
    subtitle: 'vedúci, vývojári, obchod/marketing',
    shortLabel: 'Projektový tím',
    role: 'Realizuje vývoj, pilot aj predaj',
    importance: 'Vysoký',
    interest:
      'Dokončiť MVP včas, mať jasné úlohy a rovnomerné zaťaženie',
  },
  {
    id: 'city',
    name: 'Pilotné mesto / samospráva',
    subtitle: 'zástupca mestského úradu',
    shortLabel: 'Pilotné mesto',
    role: 'Prvý zákazník a testovacie prostredie, poskytuje mapové dáta a spätnú väzbu',
    importance: 'Vysoký',
    interest:
      'Zjednodušiť vybavovanie podnetov od občanov, ušetriť čas úradníkov, bezpečne nakladať s osobnými údajmi',
  },
  {
    id: 'mentor',
    name: 'Mentor / vyučujúci',
    shortLabel: 'Mentor',
    role: 'Hodnotí projekt a usmerňuje tím',
    importance: 'Stredný',
    interest: 'Dodržanie termínov a zadania, kvalita výstupov',
  },
  {
    id: 'grant',
    name: 'Grantový partner / inkubátor',
    shortLabel: 'Grantový partner',
    role: 'Poskytuje externé financovanie (v rozpočte 10 000 €)',
    importance: 'Vysoký',
    interest:
      'Efektívne využitie prostriedkov, merateľné výsledky, reálna šanca na udržateľnosť',
  },
];

const EXTERNAL_CHANNELS: ExternalChannelItem[] = [
  {
    title: 'Mesto (zákazník)',
    tier: 'Primárny',
    description:
      'Komunikujeme s jednou kontaktnou osobou na úrade, bežne e-mailom, pri dôležitých témach videohovorom. Počas pilotu pravidelne zbierame spätnú väzbu (mimo bežnej komunikácie aj priamo v aplikácii od úradníkov).',
  },
  {
    title: 'Grantový partner',
    tier: 'Primárny',
    description:
      'Formálne prostredníctvom e-mailu a predpísaných priebežných a záverečných správ. Stretnutia len podľa dohody s partnerom.',
  },
  {
    title: 'Mentor',
    tier: 'Primárny',
    description:
      'Pravidelné konzultácie v Teams alebo osobne na škole podľa rozvrhu predmetu.',
  },
  {
    title: 'Dodávatelia (cloud, AI API, mapy) a občania',
    tier: 'Sekundárny',
    description:
      'Sekundárne skupiny. S dodávateľmi komunikujeme e-mailom podľa potreby (fakturácia, limity, výpadky). Pripomienky občanov zbierame cez formulár spätnej väzby v aplikácii a vyhodnocuje ich tím mesačne.',
  },
];

const COMMUNICATION_MATRIX: CommunicationMatrixRow[] = [
  {
    stakeholderId: 'team',
    stakeholder: 'Projektový tím',
    subject:
      'Stav úloh, prekážky, rozdelenie práce, zmeny harmonogramu a rozpočtu',
    formAndTool:
      'Týždenný online stand-up (Teams/Discord), priebežný chat, nástroj na úlohy (Notion/Trello)',
    frequency: '1× týždenne stand-up, chat denne',
    owner: 'Vedúci tímu',
    purpose:
      'Udržať prehľad o postupe oproti Ganttovmu diagramu a včas riešiť problémy',
  },
  {
    stakeholderId: 'city',
    stakeholder: 'Pilotné mesto / samospráva',
    subject:
      'Požiadavky na funkcie, import mapových dát, školenie úradníkov, výsledky pilotu, spätná väzba, ochrana osobných údajov (GDPR)',
    formAndTool:
      'E-mail, videohovor (Teams), osobná prezentácia pri odovzdaní pilotu',
    frequency: 'Raz za 2 týždne počas pilotu, potom mesačne',
    owner: 'Zástupca za obchod a vedúci tímu',
    purpose:
      'Overiť, či riešenie zodpovedá potrebám úradu, získať spätnú väzbu a referenciu',
  },
  {
    stakeholderId: 'mentor',
    stakeholder: 'Mentor / vyučujúci',
    subject:
      'Stav projektu, odovzdané výstupy, nejasnosti v zadaní, konzultácia rizík',
    formAndTool:
      'Osobná konzultácia alebo Teams, e-mail pri odovzdávaní',
    frequency: '1× za 2 týždne, vždy pred termínom odovzdania',
    owner: 'Vedúci tímu',
    purpose:
      'Získať spätnú väzbu, zosúladiť výstupy so zadaním a splniť termíny',
  },
  {
    stakeholderId: 'grant',
    stakeholder: 'Grantový partner / inkubátor',
    subject:
      'Priebežné a záverečné správy, čerpanie rozpočtu, dosiahnuté míľniky, zmeny plánu',
    formAndTool:
      'Formálny e-mail s prílohou (správa), krátky videohovor podľa potreby',
    frequency: 'Podľa podmienok grantu, orientačne štvrťročne',
    owner: 'Zodpovedný za financie (člen tímu)',
    purpose:
      'Preukázať efektívne využitie prostriedkov a udržať dôveru partnera',
  },
];

export const CommunicationPlan: React.FC<CommunicationPlanProps> = ({
  onBackToHome,
  onNavigateToModelKpi,
  onNavigateToGantt,
  onNavigateToBusiness,
  onNavigateToRisks,
  onNavigateToFinancial,
}) => {
  const [matrixFilter, setMatrixFilter] = useState<MatrixFilter>('all');
  const [highlightedId, setHighlightedId] = useState<StakeholderId | null>(null);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  const filteredMatrix =
    matrixFilter === 'all'
      ? COMMUNICATION_MATRIX
      : COMMUNICATION_MATRIX.filter((row) => row.stakeholderId === matrixFilter);

  const handlePrint = () => {
    window.print();
  };

  const handleToggleHighlight = (id: StakeholderId) => {
    setHighlightedId((prev) => (prev === id ? null : id));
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
              <span className="text-indigo-400 font-semibold">Komunikačný plán</span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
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
                <span>Gantt</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToBusiness}
                className="text-xs text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-1"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Business Case</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToRisks}
                className="text-xs text-rose-300 hover:text-rose-200 transition-colors flex items-center gap-1"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Riziká</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToFinancial}
                className="text-xs text-emerald-300 hover:text-emerald-200 transition-colors flex items-center gap-1"
              >
                <Coins className="w-3.5 h-3.5" />
                <span>Financie</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onBackToHome}
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <span>Prezentácia</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Header & Export Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800 print:border-slate-300 print:mt-0">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3 print:text-slate-600">
              <span className="text-indigo-400 font-semibold print:text-indigo-700">
                Riadenie projektu a výmena informácií
              </span>
              <span aria-hidden="true">·</span>
              <span>4 kľúčoví stakeholderi</span>
              <span aria-hidden="true">·</span>
              <span>Interná a externá komunikácia</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight text-balance print:text-slate-900">
              Komunikačný plán projektu Ideal City (IDC)
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl print:text-slate-700">
              Štruktúrovaný prehľad zainteresovaných strán, pravidiel internej tímovej a externej projektovej komunikácie a 4-riadková komunikačná matica pre riadenie vývoja, pilotu v meste a reportingu.
            </p>
          </div>

          {/* Export & View Actions */}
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
              title="Exportovať čistý PDF bez rozdelených riadkov pre odovzdanie v Teams"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Tlač / PDF</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:mt-4 print:grid-cols-4">
          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Kľúčoví stakeholderi
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-white print:text-slate-900">
              4 skupiny
            </div>
            <div className="mt-1.5 text-xs text-slate-400 print:text-slate-600">
              3 vysoký · 1 stredný význam
            </div>
          </div>

          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Interný rytmus tímu
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-indigo-400 print:text-indigo-700">
              1× týždenne
            </div>
            <div className="mt-1.5 text-xs text-slate-400 print:text-slate-600">
              Stand-up (Gantt) + denný chat
            </div>
          </div>

          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Pilotné mesto &amp; Mentor
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-emerald-400 print:text-emerald-700">
              1× za 2 týž.
            </div>
            <div className="mt-1.5 text-xs text-slate-400 print:text-slate-600">
              Počas pilotu · potom mesačne
            </div>
          </div>

          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-5 print:bg-white print:border-slate-300">
            <div className="text-xs text-slate-400 print:text-slate-600">
              Grantový reporting
            </div>
            <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-cyan-400 print:text-cyan-800">
              10 000 €
            </div>
            <div className="mt-1.5 text-xs text-slate-400 print:text-slate-600">
              Orientačne štvrťročne (správy)
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 1. STAKEHOLDERI                                                   */}
        {/* ================================================================= */}
        <section className="mt-10 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl print:bg-white print:border-slate-300 print:shadow-none print:mt-6">
          <div className="px-6 py-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 print:border-slate-300">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider print:text-indigo-700">
                <Users className="w-4 h-4 shrink-0" />
                <span>Sekcia 1 · Zainteresované strany</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 print:text-slate-900">
                1. Stakeholderi
              </h2>
            </div>

            {highlightedId && (
              <button
                onClick={() => setHighlightedId(null)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium print:hidden"
              >
                Zrušiť zvýraznenie
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                  <th className="py-3.5 px-5 font-semibold w-[24%]">Stakeholder</th>
                  <th className="py-3.5 px-5 font-semibold w-[28%]">Rola v projekte</th>
                  <th className="py-3.5 px-4 font-semibold w-28 whitespace-nowrap">Význam</th>
                  <th className="py-3.5 px-5 font-semibold">Záujem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                {STAKEHOLDERS.map((item) => {
                  const isHighlighted = highlightedId === item.id;
                  const isHigh = item.importance === 'Vysoký';

                  return (
                    <tr
                      key={item.id}
                      onClick={() => handleToggleHighlight(item.id)}
                      className={`align-top transition-colors cursor-pointer break-inside-avoid ${
                        isHighlighted
                          ? 'bg-indigo-500/15 print:bg-indigo-50'
                          : 'hover:bg-slate-900/60'
                      }`}
                    >
                      <td className="py-4 px-5 text-left">
                        <div className="font-bold text-white text-sm print:text-slate-900">
                          {item.name}
                        </div>
                        {item.subtitle && (
                          <div className="text-xs text-slate-400 mt-0.5 print:text-slate-600">
                            ({item.subtitle})
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-5 text-slate-200 leading-relaxed text-left print:text-slate-800">
                        {item.role}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap font-semibold text-left">
                        <span
                          className={
                            isHigh
                              ? 'text-emerald-400 print:text-emerald-700'
                              : 'text-amber-300 print:text-amber-700'
                          }
                        >
                          {item.importance}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-300 leading-relaxed text-left print:text-slate-700">
                        {item.interest}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. SPÔSOB KOMUNIKÁCIE (Interná + Externá)                         */}
        {/* ================================================================= */}
        <section className="mt-10 space-y-6 print:mt-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider print:text-cyan-700">
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Sekcia 2 · Komunikačné procesy a kanály</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 print:text-slate-900">
              2. Spôsob komunikácie
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interná komunikácia */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 flex flex-col justify-between break-inside-avoid print:bg-white print:border-slate-300">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3 print:text-indigo-700">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Interná komunikácia (tím)</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-4 print:text-slate-900">
                  Operatívna koordinácia v rámci tímu
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed print:text-slate-700">
                  Každodenná komunikácia beží v jednom tímovom kanáli (Teams alebo Discord). Raz za týždeň je krátky online stand-up o stave úloh podľa Ganttovho diagramu. Úlohy a termíny sledujeme v spoločnom nástroji (Notion alebo Trello). Dokumenty ukladáme do zdieľaného disku, kde má každý dokument jedného zodpovedného člena. Rozhodnutia, ktoré menia rozsah, rozpočet alebo termíny, zapisuje vedúci tímu do zápisu zo stretnutia.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-wrap gap-x-3 gap-y-1 print:border-slate-300 print:text-slate-600">
                <span>Kanál: Teams / Discord</span>
                <span aria-hidden="true">·</span>
                <span>Úlohy: Notion / Trello</span>
                <span aria-hidden="true">·</span>
                <span>Zmeny: Zápis vedúceho</span>
              </div>
            </div>

            {/* Externá komunikácia */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 break-inside-avoid print:bg-white print:border-slate-300">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3 print:text-emerald-700">
                <Globe className="w-4 h-4 shrink-0" />
                <span>Externá komunikácia</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-4 print:text-slate-900">
                Komunikácia so zákazníkom, partnermi a sekundárnymi skupinami
              </h3>

              <div className="divide-y divide-slate-800/80 print:divide-slate-200">
                {EXTERNAL_CHANNELS.map((channel, idx) => (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-sm font-bold text-white print:text-slate-900">
                        {channel.title}
                      </h4>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0 print:text-slate-600">
                        {channel.tier}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed print:text-slate-700">
                      {channel.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. KOMUNIKAČNÁ MATICA (4 riadky × 6 stĺpcov)                      */}
        {/* ================================================================= */}
        <section className="mt-10 rounded-2xl bg-[#0D1526] border border-slate-800 overflow-hidden shadow-xl print:bg-white print:border-slate-300 print:shadow-none print:mt-6">
          <div className="px-6 py-5 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:border-slate-300">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider print:text-emerald-700">
                <Table2 className="w-4 h-4 shrink-0" />
                <span>Sekcia 3 · Riadenie výmeny informácií (4 riadky)</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 print:text-slate-900">
                3. Komunikačná matica
              </h2>
            </div>

            {/* Interactive Stakeholder Filter */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-950/70 border border-slate-800 print:hidden">
              <button
                onClick={() => setMatrixFilter('all')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  matrixFilter === 'all'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Všetci (4)
              </button>
              {STAKEHOLDERS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setMatrixFilter(s.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    matrixFilter === s.id
                      ? 'bg-indigo-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="bg-slate-950/70 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                  <th className="py-3.5 px-4 font-semibold w-[15%]">Stakeholder</th>
                  <th className="py-3.5 px-4 font-semibold w-[22%]">Predmet komunikácie</th>
                  <th className="py-3.5 px-4 font-semibold w-[19%]">Forma a nástroj</th>
                  <th className="py-3.5 px-4 font-semibold w-[13%]">Frekvencia</th>
                  <th className="py-3.5 px-4 font-semibold w-[13%]">Zodpovedná osoba</th>
                  <th className="py-3.5 px-4 font-semibold w-[18%]">Účel komunikácie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-[13px] print:divide-slate-200">
                {filteredMatrix.map((row) => {
                  const isHighlighted = highlightedId === row.stakeholderId;
                  return (
                    <tr
                      key={row.stakeholderId}
                      onClick={() => handleToggleHighlight(row.stakeholderId)}
                      className={`align-top transition-colors cursor-pointer break-inside-avoid ${
                        isHighlighted
                          ? 'bg-indigo-500/15 print:bg-indigo-50'
                          : 'hover:bg-slate-900/60'
                      }`}
                    >
                      <td className="py-4 px-4 font-bold text-white text-left print:text-slate-900">
                        {row.stakeholder}
                      </td>
                      <td className="py-4 px-4 text-slate-300 leading-relaxed text-left print:text-slate-700">
                        {row.subject}
                      </td>
                      <td className="py-4 px-4 text-slate-200 leading-relaxed text-left print:text-slate-800">
                        {row.formAndTool}
                      </td>
                      <td className="py-4 px-4 text-cyan-300 font-medium leading-relaxed text-left print:text-slate-900">
                        {row.frequency}
                      </td>
                      <td className="py-4 px-4 text-slate-200 font-medium leading-relaxed text-left print:text-slate-800">
                        {row.owner}
                      </td>
                      <td className="py-4 px-4 text-slate-300 leading-relaxed text-left print:text-slate-700">
                        {row.purpose}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-800 text-xs text-slate-400 leading-relaxed print:bg-slate-50 print:border-slate-300 print:text-slate-600">
            <strong className="text-slate-300 print:text-slate-800">Poznámka k rozsahu:</strong>{' '}
            Komunikačný plán pokrýva projektové riadenie, koordináciu tímu, pilotnú spoluprácu so samosprávou a grantový reporting (nie reklamnú ani marketingovú komunikáciu).
          </div>
        </section>
      </div>
    </div>
  );
};
