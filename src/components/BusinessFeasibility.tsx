import React, { useState } from 'react';
import {
  ArrowRight,
  Printer,
  Maximize2,
  Minimize2,
  Calendar,
  Target,
  Users,
  TrendingUp,
  Cpu,
  Building2,
  Clock,
  ShieldAlert,
  CheckCircle2,
  Layers,
  GitBranch,
  AlertTriangle
} from 'lucide-react';

interface BusinessFeasibilityProps {
  onBackToHome: () => void;
  onNavigateToGantt: () => void;
  onNavigateToModelKpi: () => void;
}

type ViewFilter = 'all' | 'business-case' | 'feasibility';

interface SubGoal {
  number: string;
  title: string;
  description: string;
  metricLink: string;
}

interface AudienceSegment {
  id: string;
  segment: string;
  primaryNeed: string;
  valueDelivered: string;
}

interface CompetitorRow {
  solution: string;
  reportingSpeed: string;
  deduplication: string;
  mapAndPriorities: string;
  feedbackLoop: string;
  limitation: string;
  isIdealCity?: boolean;
}

interface GanttPhaseLink {
  phase: string;
  weeks: string;
  tasks: string;
  focus: string;
  criticalNote: string;
}

interface LimitationItem {
  code: string;
  title: string;
  riskDescription: string;
  mitigation: string;
}

const SUB_GOALS: SubGoal[] = [
  {
    number: '01',
    title: '2-klikové hlásenie s fotkou, GPS a AI tagmi',
    description:
      'Vyvinúť mobilne optimalizovaný formulár na pridávanie podnetov vrátane fotografie a automatickej geolokácie s mediánom odoslania do 30 sekúnd a AI zatriedením (#Cesty, #Osvetlenie, #Inklúzia).',
    metricLink: 'KPI 1 (≤ 30 s) · KPI 4 (≥ 80 % presnosť tagov)',
  },
  {
    number: '02',
    title: 'Automatická AI deduplikácia podnetov',
    description:
      'Nasadiť multimodálne porovnávanie fotografií, opisu a GPS okruhu, ktoré zlúči rovnaké hlásenia v jednej lokalite do jedného záznamu s narastajúcim počítadlom hlasov.',
    metricLink: 'KPI 3 (≥ 85 % detekcia duplicity · < 10 % chybné zlúčenia)',
  },
  {
    number: '03',
    title: 'Interaktívna tepelná mapa a hlasovanie občanov',
    description:
      'Vytvoriť mapové rozhranie zobrazujúce hustotu a urgentnosť nahlásených porúch v meste, kde podpora občanov určuje objektívny rebríček priorít pre technické služby.',
    metricLink: 'KPI 5 (≥ 80 % zhoda top hlasov s prioritami mapy)',
  },
  {
    number: '04',
    title: 'Transparentné sledovanie opráv pre verejnosť aj úrad',
    description:
      'Poskytnúť samospráve vyčistený prehľad na plánovanie údržby a obyvateľom viditeľný stav riešenia každého podnetu v reálnom čase (Prijaté → V riešení → Vyriešené).',
    metricLink: 'KPI 2 (≥ 90 % samostatné dokončenie občanom)',
  },
];

const TARGET_AUDIENCES: AudienceSegment[] = [
  {
    id: 'citizens',
    segment: 'Obyvatelia miest a mestských častí',
    primaryNeed:
      'Rýchlo nahlásiť výtlk, nefunkčnú lampu alebo poškodený chodník bez vypisovania dlhých úradných formulárov a vidieť, či sa problém reálne rieši.',
    valueDelivered:
      'Odoslanie podnetu na 2 kliky do 30 sekúnd, automatické priradenie polohy a priebežné sledovanie stavu opravy.',
  },
  {
    id: 'inclusion',
    segment: 'Zraniteľné skupiny a agenda #Inklúzia',
    primaryNeed:
      'Bezpečný a bezbariérový pohyb pre seniorov, rodičov s kočíkmi a osoby so zdravotným znevýhodnením, ktoré bariéry v meste zasahujú najviac.',
    valueDelivered:
      'Samostatná kategória #Inklúzia a hlasovanie komunity, ktoré zvýrazní kritické prekážky (chýbajúce nájazdy, rozbité obrubníky) na vrchole priorít.',
  },
  {
    id: 'commuters',
    segment: 'Študenti, dochádzajúci a návštevníci',
    primaryNeed:
      'Jednoduchý nástroj na upozornenie na poruchu v oblasti, kde človek nebýva a nepozná kontakty na príslušný miestny úrad či správcu komunikácie.',
    valueDelivered:
      'Jednotná webová platforma bez potreby inštalácie aplikácie; GPS automaticky priradí podnet k správnej mestskej zóne.',
  },
  {
    id: 'municipality',
    segment: 'Mestské úrady, technické služby a zastupiteľstvá',
    primaryNeed:
      'Znížiť administratívnu záťaž z desiatok rovnakých e-mailov a rozhodovať o rozpočte opráv na základe overených dát z terénu, nie pocitov.',
    valueDelivered:
      'Predspracovaná databáza bez duplicít, automaticky roztriedené kategórie a tepelná mapa priorít podložená hlasmi občanov.',
  },
];

const EXPECTED_BENEFITS = [
  {
    metric: '15 min → 30 s',
    title: 'Radikálne zrýchlenie nahlasovania',
    detail:
      'Odstránenie povinných textových formulárov a manuálneho hľadania parciel či adries skracuje čas hlásenia o vyše 90 %.',
  },
  {
    metric: '-70 % šumu',
    title: 'Koniec duplicitnej agendy na úrade',
    detail:
      'Namiesto 40 samostatných tiketov o tom istom výtlku dostane úradník jeden konsolidovaný záznam so silou 40 hlasov.',
  },
  {
    metric: '100 % dátová stopa',
    title: 'Objektívne plánovanie rozpočtu opráv',
    detail:
      'Tepelná mapa kombinuje frekvenciu hlásení, kategóriu poškodenia a podporu obyvateľov pre presné alokovanie financií.',
  },
  {
    metric: 'Vyššia dôvera',
    title: 'Aktívna komunita namiesto frustrácie',
    detail:
      'Keď občania vidia posun stavu opravy na verejnej mape, rastie ich ochota konštruktívne spolupracovať so samosprávou.',
  },
];

const COMPETITOR_MATRIX: CompetitorRow[] = [
  {
    solution: 'Telefonické linky a e-maily úradu',
    reportingSpeed: '5–15 minút',
    deduplication: 'Žiadna (ručné triedenie)',
    mapAndPriorities: 'Nie (interné tabuľky)',
    feedbackLoop: 'Minimálna / oneskorená',
    limitation: 'Zahltenie úradníkov opakovanými hovormi, chýba fotografia a presná GPS poloha.',
  },
  {
    solution: 'Oficiálne statické formuláre miest',
    reportingSpeed: '10–15 minút',
    deduplication: 'Žiadna',
    mapAndPriorities: 'Zriedkavo',
    feedbackLoop: 'Len e-mailové potvrdenie',
    limitation: 'Zložitá registrácia a povinné polia odrádzajú občanov priamo na ulici.',
  },
  {
    solution: 'Sociálne siete a miestne skupiny',
    reportingSpeed: '1–3 minúty',
    deduplication: 'Žiadna (duplicitné posty)',
    mapAndPriorities: 'Nie (chronologický feed)',
    feedbackLoop: 'Neformálne komentáre',
    limitation: 'Príspevky rýchlo zapadnú v novinkách a úrad ich nevie systematicky spracovať.',
  },
  {
    solution: 'Klasické občianske portály (napr. Odkaz pre starostu)',
    reportingSpeed: '4–8 minút',
    deduplication: 'Manuálna kontrola administrátorom',
    mapAndPriorities: 'Základné špendlíky na mape',
    feedbackLoop: 'Áno (stav riešenia)',
    limitation: 'Vyžadujú ručné zadávanie kategórie a manuálne vyhľadávanie, či podnet už niekto pridal.',
  },
  {
    solution: 'Ideal City (IDC)',
    reportingSpeed: '≤ 30 sekúnd (2 kliky)',
    deduplication: 'Automatická AI deduplikácia (≥ 85 %)',
    mapAndPriorities: 'Interaktívna tepelná mapa + váha hlasov',
    feedbackLoop: 'Real-time sledovanie stavu a notifikácie',
    limitation: 'Spája fotku, GPS, AI triedenie a hlasovanie do jediného bezbariérového toku.',
    isIdealCity: true,
  },
];

const GANTT_FEASIBILITY_PHASES: GanttPhaseLink[] = [
  {
    phase: 'Fáza 1 · Koncept & Metriky',
    weeks: 'T1 – T3',
    tasks: 'A, B, C',
    focus: 'Schválenie myšlienky (A), inicializácia webstránky v React/Tailwind (B) a stanovenie 5 merateľných KPI (C).',
    criticalNote: 'Kritická cesta · sekvenčné nadväzovanie',
  },
  {
    phase: 'Fáza 2 · Analýza & Paralelný plán',
    weeks: 'T4 – T5',
    tasks: 'D, F (paralelne), E',
    focus: 'Analýza používateľov a problémov (D) súbežne s metodikou Agile a harmonogramom (F), následný návrh funkcií (E).',
    criticalNote: 'Úloha F má 2 týždne rezervu (float T5–T6)',
  },
  {
    phase: 'Fáza 3 · Makety & Obsah webu',
    weeks: 'T6 – T7',
    tasks: 'G, H',
    focus: 'Návrh obrazoviek a tepelnej mapy (G) a integrácia celej dokumentácie (Model, KPI, SWOT, Gantt, Business Case) na web (H).',
    criticalNote: 'Úloha H spája kritickú vetvu G a paralelnú vetvu F',
  },
  {
    phase: 'Fáza 4 · Kontrola & Odovzdanie',
    weeks: 'T8 – T9',
    tasks: 'I, J',
    focus: 'Záverečná kontrola súladu so zadaním, validácia textov a príprava prezentácie (I), finálne odovzdanie v Teams (J).',
    criticalNote: 'Celková kritická cesta = presne 9 týždňov',
  },
];

const LIMITATIONS: LimitationItem[] = [
  {
    code: 'OBM-01',
    title: 'Kvalita vstupných fotografií a nepresnosť GPS v hustej zástavbe',
    riskDescription:
      'Rozmazané zábery v noci alebo odchýlka GPS medzi vysokými budovami môžu znížiť spoľahlivosť AI deduplikácie a kategorizácie.',
    mitigation:
      'Kombinácia GPS okruhu (napr. 25–40 m) s vizuálnou zhodou snímok, krátky náhľad polohy na mape pred odoslaním a iteratívne ladenie promptov na reálnych dátach.',
  },
  {
    code: 'OBM-02',
    title: 'Integrácia s heterogénnymi informačnými systémami miest',
    riskDescription:
      'Mestské úrady a technické služby prevádzkujú rozdielne a často uzavreté interné systémy (DMS/ERP) bez jednotného API.',
    mitigation:
      'V prvej fáze nezávislý webový dashboard pre úradníkov s exportom štruktúrovaných dát (CSV/JSON/PDF), neskôr modulárne webhook napojenie na mestské systémy.',
  },
  {
    code: 'OBM-03',
    title: 'Overovanie pravdivosti hlásení, spam a ochrana súkromia (GDPR)',
    riskDescription:
      'Riziko zneužitia otvoreného formulára na falošné podnety alebo náhodné zachytenie tvárí osôb a ŠPZ vozidiel na fotografiách.',
    mitigation:
      'Automatické anonymizovanie citlivých oblastí na fotkách pred uložením, detekcia anomálií pri hromadnom hlasovaní a rola administrátora pre moderáciu nahlásených príspevkov.',
  },
  {
    code: 'OBM-04',
    title: 'Počiatočný „cold-start“ problém a digitálna gramotnosť seniorov',
    riskDescription:
      'V prvých týždňoch pilotu môže byť počet hlásení nízky a časť starších obyvateľov nemusí mať skúsenosti s mobilným hlásením.',
    mitigation:
      'Nasadenie v spolupráci s mestskou časťou cez QR kódy na výveskách, maximálne zjednodušenie rozhrania na 2 kliky a zohľadnenie offline/kancelárskeho zadania podnetu úradníkom.',
  },
];

export const BusinessFeasibility: React.FC<BusinessFeasibilityProps> = ({
  onBackToHome,
  onNavigateToGantt,
  onNavigateToModelKpi,
}) => {
  const [viewFilter, setViewFilter] = useState<ViewFilter>('all');
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  const handlePrint = () => {
    window.print();
  };

  const showBusinessCase = viewFilter === 'all' || viewFilter === 'business-case';
  const showFeasibility = viewFilter === 'all' || viewFilter === 'feasibility';

  return (
    <div className={`py-12 md:py-16 bg-[#0B1120] text-slate-100 print:bg-white print:text-slate-900 print:py-4 ${presentationMode ? 'px-2' : ''}`}>
      <div className={`${presentationMode ? 'max-w-full px-4 sm:px-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>

        {/* Breadcrumb & Navigation Helper */}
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
              <span className="text-emerald-400 font-semibold">Business Case &amp; Feasibility</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onNavigateToModelKpi}
                className="text-xs text-slate-300 hover:text-white transition-colors"
              >
                Model, KPI &amp; SWOT
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onNavigateToGantt}
                className="text-xs text-amber-300 hover:text-amber-200 transition-colors"
              >
                Harmonogram (Gantt)
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                onClick={onBackToHome}
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <span>Návrat na prezentáciu projektu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Page Title & Action Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800 print:border-slate-300 print:mt-0">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3 print:text-slate-600">
              <span className="text-emerald-400 font-semibold print:text-emerald-700">Strategické zdôvodnenie projektu</span>
              <span aria-hidden="true">·</span>
              <span>Business Case (3 b.)</span>
              <span aria-hidden="true">·</span>
              <span>Feasibility Study (3 b.)</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight text-balance print:text-slate-900">
              Business Case &amp; Analýza uskutočniteľnosti
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl print:text-slate-700">
              Ekonomicko-spoločenské zdôvodnenie platformy Ideal City (IDC) pre AI správu mestských opráv a konkrétne posúdenie technickej, organizačnej a časovej realizovateľnosti na základe 9-týždňového harmonogramu.
            </p>
          </div>

          {/* Export & View Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2.5 print:hidden shrink-0">
            <div className="flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800">
              <button
                onClick={() => setViewFilter('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  viewFilter === 'all'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Všetko
              </button>
              <button
                onClick={() => setViewFilter('business-case')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  viewFilter === 'business-case'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Business Case
              </button>
              <button
                onClick={() => setViewFilter('feasibility')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  viewFilter === 'feasibility'
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Feasibility Study
              </button>
            </div>

            <button
              onClick={() => setPresentationMode(!presentationMode)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title="Prepnúť čistý režim celej šírky pre screenshot do Microsoft Teams"
            >
              {presentationMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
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

        {/* Quick Anchor Strip */}
        <div className="mt-6 flex flex-wrap gap-2.5 print:hidden">
          {showBusinessCase && (
            <>
              <a
                href="#bc-problem-goals"
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                01. Problém a ciele
              </a>
              <a
                href="#bc-audience-benefits"
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                02. Cieľová skupina a prínosy
              </a>
              <a
                href="#bc-competition"
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                03. Analýza konkurencie
              </a>
            </>
          )}
          {showFeasibility && (
            <>
              <a
                href="#fs-pillars"
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-xs font-medium text-cyan-300 hover:text-white transition-colors"
              >
                04. Technická a organizačná uskutočniteľnosť
              </a>
              <a
                href="#fs-timeline"
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-xs font-medium text-amber-300 hover:text-white transition-colors"
              >
                05. Časová uskutočniteľnosť (Gantt)
              </a>
              <a
                href="#fs-verdict"
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                06. Zhodnotenie a obmedzenia
              </a>
            </>
          )}
        </div>

        {/* ================================================================= */}
        {/* ČASŤ 1: BUSINESS CASE (3 b.)                                      */}
        {/* ================================================================= */}
        {showBusinessCase && (
          <section className="mt-12 space-y-12 print:mt-6 print:space-y-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 print:border-slate-300">
              <div>
                <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider print:text-emerald-700">
                  Časť 01 · Biznisové zdôvodnenie
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1 print:text-slate-900">
                  Business Case – Ideal City (IDC)
                </h2>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-400 hidden sm:block print:text-slate-600">
                4 čiastkové ciele · 4 cieľové skupiny · 5 porovnávaných riešení
              </div>
            </div>

            {/* 1.1 Problém / Potreba + Hlavný cieľ */}
            <div id="bc-problem-goals" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Problém / Potreba */}
              <div className="lg:col-span-7 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 flex flex-col justify-between print:bg-white print:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-rose-400 mb-3 print:text-rose-700">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Problém / Potreba</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 print:text-slate-900">
                    Rozdrobené hlásenia, duplicity a chýbajúce priority opráv
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4 print:text-slate-700">
                    Obyvatelia miest sa denne stretávajú s poškodenou mestskou infraštruktúrou – od nebezpečných výtlkov na cestách cez nefunkčné pouličné osvetlenie až po chýbajúce bezbariérové nájazdy (#Inklúzia). Existujúce kanály vyžadujú zdĺhavé vypĺňanie formulárov (10 až 15 minút), manuálne zadávanie presnej adresy a neponúkajú prehľad o tom, či problém už niekto nenahlásil.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed print:text-slate-700">
                    V dôsledku toho občania strácajú motiváciu podnety posielať, zatiaľ čo mestské úrady sú zahltené desiatkami duplicitných e-mailov o tej istej poruche bez objektívnych dát o tom, ktoré lokality trápia najväčší počet obyvateľov.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-3 gap-4 text-xs print:border-slate-300">
                  <div>
                    <div className="font-mono tabular-nums text-lg font-bold text-rose-400 print:text-rose-700">~15 min</div>
                    <div className="text-slate-400 mt-0.5 print:text-slate-600">Bežný čas hlásenia</div>
                  </div>
                  <div>
                    <div className="font-mono tabular-nums text-lg font-bold text-amber-400 print:text-amber-700">Duplicity</div>
                    <div className="text-slate-400 mt-0.5 print:text-slate-600">Desiatky identických správ</div>
                  </div>
                  <div>
                    <div className="font-mono tabular-nums text-lg font-bold text-emerald-400 print:text-emerald-700">≤ 30 sek</div>
                    <div className="text-slate-400 mt-0.5 print:text-slate-600">Cieľ Ideal City na 2 kliky</div>
                  </div>
                </div>
              </div>

              {/* Hlavný cieľ projektu */}
              <div className="lg:col-span-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-7 sm:p-8 flex flex-col justify-between print:bg-slate-50 print:border-emerald-600">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-400 mb-3 print:text-emerald-700">
                    <Target className="w-4 h-4 shrink-0" />
                    <span>Hlavný cieľ projektu</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 print:text-slate-900">
                    Prepojiť občana a mesto pomocou AI a tepelnej mapy priorít
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed print:text-slate-800">
                    Vytvoriť prístupnú webovú platformu Ideal City (IDC), ktorá umožní občanom nahlásiť problém v meste na 2 kliky pomocou fotografie a automatického GPS, automaticky odstráni duplicity a roztriedi podnety pomocou umelej inteligencie a zobrazí priority na interaktívnej tepelnej mape s cieľom urýchliť a zefektívniť mestské opravy.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800 space-y-2.5 text-xs text-slate-300 print:border-slate-300 print:text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 print:text-emerald-700" />
                    <span>Riešenie bez nutnosti inštalácie mobilnej aplikácie</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 print:text-emerald-700" />
                    <span>Hlasy občanov namiesto duplicitných tiketov pre úrad</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 print:text-emerald-700" />
                    <span>Overenie úspešnosti cez 5 merateľných KPI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 1.2 Čiastkové ciele projektu (4 konkrétne podciele) */}
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 print:bg-white print:border-slate-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-800 print:border-slate-300">
                <div>
                  <h3 className="text-xl font-bold text-white print:text-slate-900">
                    Čiastkové ciele projektu (4 merateľné podciele)
                  </h3>
                  <p className="text-sm text-slate-400 mt-1 print:text-slate-600">
                    Rozmenenie hlavného cieľa na konkrétne funkčné dodávky naviazané na projektové KPI.
                  </p>
                </div>
                <button
                  onClick={onNavigateToModelKpi}
                  className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 print:hidden whitespace-nowrap"
                >
                  <span>Prejsť na tabuľku KPI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-6">
                {SUB_GOALS.map((goal) => (
                  <div key={goal.number} className="pb-5 border-b border-slate-800/80 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0 print:border-slate-200">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono tabular-nums text-sm font-bold text-emerald-400 print:text-emerald-700">
                        {goal.number}.
                      </span>
                      <h4 className="text-base font-bold text-white print:text-slate-900">
                        {goal.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed pl-7 print:text-slate-700">
                      {goal.description}
                    </p>
                    <div className="mt-2 pl-7 text-xs font-mono tabular-nums text-slate-400 print:text-slate-600">
                      Väzba: {goal.metricLink}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 1.3 Cieľová skupina & Očakávané výsledky */}
            <div id="bc-audience-benefits" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Cieľová skupina */}
              <div className="lg:col-span-7 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 print:bg-white print:border-slate-300">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-400 mb-2 print:text-blue-700">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Cieľová skupina</span>
                </div>
                <h3 className="text-xl font-bold text-white print:text-slate-900">
                  Pre koho je platforma určená a aké potreby rieši
                </h3>

                <div className="mt-6 divide-y divide-slate-800/80 print:divide-slate-200">
                  {TARGET_AUDIENCES.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="text-sm font-bold text-white print:text-slate-900">
                        {item.segment}
                      </div>
                      <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                        <div className="text-slate-400 print:text-slate-600">
                          <span className="font-semibold text-slate-300 print:text-slate-800">Potreba: </span>
                          {item.primaryNeed}
                        </div>
                        <div className="text-slate-300 print:text-slate-700">
                          <span className="font-semibold text-emerald-400 print:text-emerald-700">Prínos IDC: </span>
                          {item.valueDelivered}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Očakávané výsledky a prínosy */}
              <div className="lg:col-span-5 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 flex flex-col justify-between print:bg-white print:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-400 mb-2 print:text-emerald-700">
                    <TrendingUp className="w-4 h-4 shrink-0" />
                    <span>Očakávané výsledky a prínosy</span>
                  </div>
                  <h3 className="text-xl font-bold text-white print:text-slate-900">
                    Merateľná hodnota pre mesto a občanov
                  </h3>

                  <div className="mt-6 divide-y divide-slate-800/80 print:divide-slate-200">
                    {EXPECTED_BENEFITS.map((benefit, idx) => (
                      <div key={idx} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="text-sm font-bold text-white print:text-slate-900">
                            {benefit.title}
                          </h4>
                          <span className="font-mono tabular-nums text-xs font-semibold text-emerald-400 shrink-0 print:text-emerald-700">
                            {benefit.metric}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed print:text-slate-700">
                          {benefit.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 1.4 Analýza konkurencie a alternatívnych riešení */}
            <div id="bc-competition" className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden print:bg-white print:border-slate-300">
              <div className="p-7 sm:p-8 border-b border-slate-800 print:border-slate-300">
                <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1.5 print:text-cyan-700">
                  Porovnanie s existujúcimi alternatívami
                </div>
                <h3 className="text-xl font-bold text-white print:text-slate-900">
                  Analýza konkurencie a alternatívnych riešení
                </h3>
                <p className="mt-2 text-sm text-slate-300 max-w-3xl leading-relaxed print:text-slate-700">
                  Občania dnes nahlasujú mestské poruchy cez telefónne linky úradov, statické formuláre, lokálne skupiny na sociálnych sieťach alebo klasické mapové portály. Tieto kanály sú však roztrúsené, vyžadujú ručné triedenie a nedokážu automaticky spájať duplicitné hlásenia do priorít.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400 print:bg-slate-100 print:text-slate-700 print:border-slate-300">
                      <th className="py-3.5 px-5 font-semibold">Riešenie / Kanál</th>
                      <th className="py-3.5 px-4 font-semibold">Čas nahlásenia</th>
                      <th className="py-3.5 px-4 font-semibold">Deduplikácia</th>
                      <th className="py-3.5 px-4 font-semibold">Mapa &amp; Priority</th>
                      <th className="py-3.5 px-4 font-semibold">Spätná väzba</th>
                      <th className="py-3.5 px-5 font-semibold">Kľúčový rozdiel / Limit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-xs print:divide-slate-200">
                    {COMPETITOR_MATRIX.map((row, idx) => (
                      <tr
                        key={idx}
                        className={
                          row.isIdealCity
                            ? 'bg-emerald-500/10 text-white font-medium print:bg-emerald-50 print:text-slate-900'
                            : 'hover:bg-slate-800/30 text-slate-300 print:text-slate-700'
                        }
                      >
                        <td className="py-4 px-5 font-bold text-white print:text-slate-900">
                          <span className={row.isIdealCity ? 'text-emerald-400 print:text-emerald-700' : ''}>
                            {row.solution}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono tabular-nums whitespace-nowrap">
                          {row.reportingSpeed}
                        </td>
                        <td className="py-4 px-4">{row.deduplication}</td>
                        <td className="py-4 px-4">{row.mapAndPriorities}</td>
                        <td className="py-4 px-4">{row.feedbackLoop}</td>
                        <td className="py-4 px-5 leading-relaxed">{row.limitation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* ČASŤ 2: ANALÝZA USKUTOČNITEĽNOSTI / FEASIBILITY STUDY (3 b.)       */}
        {/* ================================================================= */}
        {showFeasibility && (
          <section className="mt-16 pt-12 border-t border-slate-800 space-y-10 print:mt-8 print:pt-6 print:border-slate-300 print:space-y-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 print:border-slate-300">
              <div>
                <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider print:text-cyan-700">
                  Časť 02 · Overenie realizovateľnosti
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1 print:text-slate-900">
                  Analýza uskutočniteľnosti (Feasibility Study)
                </h2>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-400 hidden sm:block print:text-slate-600">
                Technická · Organizačná · Časová (9 týždňov) · Obmedzenia
              </div>
            </div>

            {/* 2.1 Technická a Organizačná uskutočniteľnosť (konkrétne argumenty) */}
            <div id="fs-pillars" className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Technická uskutočniteľnosť */}
              <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 flex flex-col justify-between print:bg-white print:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-cyan-400 mb-3 print:text-cyan-700">
                    <Cpu className="w-4 h-4 shrink-0" />
                    <span>1. Technická uskutočniteľnosť</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 print:text-slate-900">
                    Dostupný webový stack, natívne API prehliadača a modulárna AI
                  </h3>

                  <div className="space-y-4 text-sm text-slate-300 leading-relaxed print:text-slate-700">
                    <div>
                      <span className="font-bold text-white block print:text-slate-900">
                        Používateľské rozhranie bez natívnej inštalácie:
                      </span>
                      Webová aplikácia postavená na TypeScript, React a Tailwind CSS funguje priamo v mobilnom aj desktopovom prehliadači. Pre zber fotografie a súradníc stačia štandardné rozhrania prehliadača (<code className="font-mono text-xs text-cyan-300 print:text-cyan-800">Geolocation API</code> a prístup ku kamere cez <code className="font-mono text-xs text-cyan-300 print:text-cyan-800">capture=&quot;environment&quot;</code>) bez potreby špecializovaného hardvéru alebo drahého vývoja pre iOS/Android zvlášť.
                    </div>

                    <div>
                      <span className="font-bold text-white block print:text-slate-900">
                        AI spracovanie a mapové podklady v bezplatných kvótach:
                      </span>
                      Automatická kategorizácia (<code className="font-mono text-xs text-emerald-400 print:text-emerald-700">#Cesty</code>, <code className="font-mono text-xs text-emerald-400 print:text-emerald-700">#Osvetlenie</code>, <code className="font-mono text-xs text-emerald-400 print:text-emerald-700">#Inklúzia</code>) a deduplikácia kombinujú priestorové filtrovanie GPS súradníc (v okruhu niekoľkých desiatok metrov) s multimodálnou AI analýzou obrazu a textu cez REST API. Na vykreslenie interaktívnej tepelnej mapy sú bezplatne dostupné otvorené podklady OpenStreetMap/Leaflet a na ukladanie hlásení ľahká databáza či cloudové úložisko so študentským tierom.
                    </div>

                    <div>
                      <span className="font-bold text-white block print:text-slate-900">
                        Kompetencie tímu a udržateľnosť:
                      </span>
                      Členovia tímu disponujú praktickými znalosťami tvorby HTML/CSS/TypeScript rozhraní, práce s HTTP API a návrhu dátových štruktúr, čo umožňuje zostaviť a otestovať funkčný prototyp (MVP) bez externých dodávateľov.
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-wrap gap-x-4 gap-y-1 print:border-slate-300 print:text-slate-600">
                  <span>Stack: React · TypeScript · Tailwind</span>
                  <span aria-hidden="true">·</span>
                  <span>API: Geolocation · Vision AI · OpenStreetMap</span>
                </div>
              </div>

              {/* Organizačná a prevádzková uskutočniteľnosť */}
              <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 flex flex-col justify-between print:bg-white print:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-400 mb-3 print:text-blue-700">
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>2. Organizačná a prevádzková uskutočniteľnosť</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 print:text-slate-900">
                    Jasné rozdelenie tímových rolí a moderovaná prevádzka
                  </h3>

                  <div className="space-y-4 text-sm text-slate-300 leading-relaxed print:text-slate-700">
                    <div>
                      <span className="font-bold text-white block print:text-slate-900">
                        Rozdelenie zodpovedností počas realizácie:
                      </span>
                      Práce sú v rámci agilných 2-týždňových iterácií rozdelené medzi členov tímu: (1) dizajn používateľského rozhrania a 2-klikového formulára, (2) dátový model, logika AI deduplikácie/kategorizácie a anotovaná testovacia sada pre KPI 3–4, (3) používateľské testovanie rýchlosti (KPI 1–2), dokumentácia, SWOT a prezentácia.
                    </div>

                    <div>
                      <span className="font-bold text-white block print:text-slate-900">
                        Prevádzkový model po nasadení:
                      </span>
                      Platforma beží na štandardnom cloudovom webhostingu s nízkymi prevádzkovými nákladmi. Obyvatelia pridávajú podnety a hlasy samostatne, zatiaľ čo pridelený administrátor / mestský koordinátor vykonáva dohľad nad nahlásenými príspevkami – odstraňuje duplicitné anomálie, nepravdivý obsah alebo spam a aktualizuje stav opravy po zásahu technických služieb.
                    </div>

                    <div>
                      <span className="font-bold text-white block print:text-slate-900">
                        Zapojenie samosprávy bez nutnosti preškolenia IT oddelenia:
                      </span>
                      Výstup pre mesto má podobu prehľadného rebríčka priorít a tepelnej mapy, takže referenti technických služieb môžu s dátami pracovať okamžite bez zložitých školení.
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-wrap gap-x-4 gap-y-1 print:border-slate-300 print:text-slate-600">
                  <span>Riadenie: Agilný vývoj</span>
                  <span aria-hidden="true">·</span>
                  <span>Prevádzka: Cloud hosting + Moderácia obsahu</span>
                </div>
              </div>
            </div>

            {/* 2.2 Časová uskutočniteľnosť (Priamo prepojená na Ganttov diagram A–J) */}
            <div id="fs-timeline" className="rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 print:bg-white print:border-slate-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 print:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-400 mb-2 print:text-amber-700">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>3. Časová uskutočniteľnosť (väzba na Ganttov diagram)</span>
                  </div>
                  <h3 className="text-xl font-bold text-white print:text-slate-900">
                    Realizácia v rámci 9-týždňového harmonogramu (úlohy A až J)
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 max-w-3xl print:text-slate-700">
                    Harmonogram projektu pokrýva koncepčnú, analytickú, dizajnovú a dokumentačnú fázu v rozsahu 9 týždňov (T1–T9). Kritická cesta <span className="font-mono text-emerald-400 print:text-emerald-700">A → B → C → D → E → G → H → I → J</span> definuje striktnú 1-týždňovú kadenciu na jeden míľnik, pričom paralelná úloha F znižuje riziko časového sklzu.
                  </p>
                </div>

                <button
                  onClick={onNavigateToGantt}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 transition-colors flex items-center gap-2 shrink-0 print:hidden whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Otvoriť Ganttov diagram</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-6">
                {GANTT_FEASIBILITY_PHASES.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/90 flex flex-col justify-between print:bg-slate-50 print:border-slate-300">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums mb-2">
                        <span className="text-amber-400 font-bold print:text-amber-700">{item.weeks}</span>
                        <span className="text-slate-400 print:text-slate-600">Úlohy: {item.tasks}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mb-2 print:text-slate-900">
                        {item.phase}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed print:text-slate-700">
                        {item.focus}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-emerald-400 print:border-slate-300 print:text-emerald-700">
                      {item.criticalNote}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300 print:border-slate-300 print:text-slate-700">
                <div className="flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-emerald-400 shrink-0 print:text-emerald-700" />
                  <span>
                    <strong>Prečo je harmonogram realistický:</strong> Každá úloha má ohraničený výstup v trvaní 1 týždňa a úloha F (Model realizácie a harmonogram) beží v T4 paralelne s úlohou D s časovou rezervou 2 týždne (T5–T6) pred integráciou v úlohe H.
                  </span>
                </div>
              </div>
            </div>

            {/* 2.3 Celkové zhodnotenie uskutočniteľnosti a hlavné obmedzenia */}
            <div id="fs-verdict" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Celkový verdikt */}
              <div className="lg:col-span-5 rounded-2xl bg-slate-900/90 border border-emerald-500/35 p-7 sm:p-8 flex flex-col justify-between print:bg-emerald-50 print:border-emerald-600">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-400 mb-3 print:text-emerald-700">
                    <Layers className="w-4 h-4 shrink-0" />
                    <span>Celkové zhodnotenie uskutočniteľnosti</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 print:text-slate-900">
                    Projekt je realizovateľný s nízkymi nákladmi a jasným plánom
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed mb-4 print:text-slate-800">
                    Na základe technickej, organizačnej aj časovej analýzy možno konštatovať, že projekt Ideal City je v rozsahu konceptu, projektovej webstránky a následného MVP prototypu plne uskutočniteľný. Využíva overené štandardné webové technológie bez požiadavky na špecializovaný hardvér a má realisticky rozdelený 9-týždňový plán.
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed print:text-slate-700">
                    Prechod z prototypu do ostrej mestskej prevádzky však nie je automatický – úspech závisí od zvládnutia štyroch kľúčových obmedzení uvedených vpravo.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-3 gap-3 text-xs print:border-emerald-300">
                  <div>
                    <div className="font-bold text-emerald-400 print:text-emerald-800">Technická</div>
                    <div className="text-slate-400 mt-0.5 print:text-slate-700">Vysoká (Web + AI API)</div>
                  </div>
                  <div>
                    <div className="font-bold text-emerald-400 print:text-emerald-800">Organizačná</div>
                    <div className="text-slate-400 mt-0.5 print:text-slate-700">Vysoká (Role tímu)</div>
                  </div>
                  <div>
                    <div className="font-bold text-amber-400 print:text-amber-800">Časová</div>
                    <div className="text-slate-400 mt-0.5 print:text-slate-700">Reálna (9 týždňov)</div>
                  </div>
                </div>
              </div>

              {/* Podstatné obmedzenia a mitigácie */}
              <div className="lg:col-span-7 rounded-2xl bg-slate-900/80 border border-slate-800 p-7 sm:p-8 print:bg-white print:border-slate-300">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-400 mb-2 print:text-amber-700">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Podstatné obmedzenia projektu</span>
                </div>
                <h3 className="text-xl font-bold text-white print:text-slate-900">
                  4 kľúčové limity a spôsob ich zmiernenia
                </h3>

                <div className="mt-5 divide-y divide-slate-800/80 print:divide-slate-200">
                  {LIMITATIONS.map((lim) => (
                    <div key={lim.code} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono tabular-nums text-xs font-bold text-amber-400 print:text-amber-700">
                          {lim.code}
                        </span>
                        <h4 className="text-sm font-bold text-white print:text-slate-900">
                          {lim.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed print:text-slate-600">
                        <strong className="text-slate-300 print:text-slate-800">Obmedzenie:</strong> {lim.riskDescription}
                      </p>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed print:text-slate-700">
                        <strong className="text-emerald-400 print:text-emerald-700">Opatrenie:</strong> {lim.mitigation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
