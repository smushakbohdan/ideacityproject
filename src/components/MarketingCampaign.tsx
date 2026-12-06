import React, { useState } from 'react';
import {
  ArrowRight,
  Printer,
  Maximize2,
  Minimize2,
  Megaphone,
  Users,
  Target,
  Image as ImageIcon,
  Sparkles,
  Download,
  ZoomIn,
  X,
  Copy,
  Check,
  MapPin,
  Coins,
  MessageSquare,
  ShieldAlert,
  BarChart3,
  Calendar,
  FileCheck2,
} from 'lucide-react';
import posterImg from '../assets/images/ideal_city_poster_1796575809821.jpg';

interface MarketingCampaignProps {
  onBackToHome: () => void;
  onNavigateToModelKpi: () => void;
  onNavigateToGantt: () => void;
  onNavigateToBusiness: () => void;
  onNavigateToRisks: () => void;
  onNavigateToFinancial: () => void;
  onNavigateToCommunication: () => void;
}

const SOCIAL_POST_TEXT = `Štve ťa výtlk na ceste alebo zhasnutá lampa v tvojej ulici?
Už nemusíš písať dlhé e-maily na úrad ani dúfať, že si tvoj komentár niekto všimne. S Ideal City nahlásiš problém priamo z mobilu na 2 kliky za menej než 30 sekúnd:

1. Odfoť problém – poloha sa doplní automaticky.
2. AI zlúči duplicitné hlásenia, aby sa úrad nezahltil.
3. Tepelná mapa ukáže mestu, kde treba opraviť najskôr.

Pozri si interaktívnu ukážku a nahlás prvé miesto ešte dnes.
#IdealCity #SmartCitySK #OpravaNa2Kliky #MojeMesto #MestskeOpravy`;

interface AudienceRow {
  segment: string;
  tier: 'Primárna (B2C)' | 'Sekundárna (B2G)';
  profile: string;
  needs: string;
  channels: string;
}

const AUDIENCE_ROWS: AudienceRow[] = [
  {
    segment: 'Aktívni obyvatelia mesta (20 – 55 r.)',
    tier: 'Primárna (B2C)',
    profile:
      'Každodenní vodiči, rodičia s kočíkmi, cyklisti, majitelia psov a mladí pracujúci v malých a stredných slovenských mestách. Problémy si bežne fotia mobilom a riešia ich v susedských skupinách, no vyhýbajú sa zdĺhavým úradným formulárom.',
    needs:
      'Nahlásiť výtlk, nefunkčné osvetlenie či čiernu skládku za ≤ 30 sekúnd na 2 kliky bez byrokracie a vidieť reálny stav opravy.',
    channels:
      'Lokálne Facebook skupiny („Čo sa deje v meste“, dopravné a susedské komunity), Instagram Reels, TikTok (geolokačné cielenie), miestne médiá, mestské podujatia, zastávky MHD a sídliská.',
  },
  {
    segment: 'Samosprávy a technické služby',
    tier: 'Sekundárna (B2G)',
    profile:
      'Zástupcovia okresných a menších miest (20 000 – 80 000 obyvateľov) — vedúci technických služieb, odbory dopravy a údržby, Smart City koordinátori a prednostovia mestských úradov.',
    needs:
      'Odstrániť desiatky duplicitných e-mailov a telefonátov na ten istý problém (AI deduplikácia) a plánovať opravy objektívne podľa tepelnej mapy.',
    channels:
      'LinkedIn, ZMOS a odborné Smart City konferencie, priame online demo ukážky a merateľné referencie z pilotného mesta.',
  },
];

const STRATEGY_STEPS = [
  {
    step: '01',
    title: 'Autentické videá „Pred a Po“ z ulíc',
    description:
      'Krátke 15 – 30-sekundové videá na Instagram Reels, TikToku a v lokálnych Facebook skupinách: reálny výtlk → nahlásenie za 20 sekúnd na 2 kliky → zlúčenie duplicít cez AI → hotová oprava mestom.',
  },
  {
    step: '02',
    title: 'Mesačná tepelná mapa opráv',
    description:
      'Pravidelné vizuálne zhrnutia z pilotného mesta (napr. „Top 5 opravených miest v našej štvrti“), ktoré občanom transparentne ukazujú, že ich hlásenia vedú k viditeľným výsledkom.',
  },
  {
    step: '03',
    title: 'B2G prípadová štúdia pre ďalšie mestá',
    description:
      'Namerané výsledky z pilotu (čas nahlásenia ≤ 30 s, ≥ 85 % zlúčených duplicít) spracované do krátkej prípadovej štúdie na LinkedIn na podporu predaja SaaS predplatného (200 €/mes.).',
  },
];

const STRATEGY_REASONS = [
  {
    title: 'Súlad s rozpočtom (150 €/mes.)',
    detail:
      'Stratégia presne rešpektuje marketingový rozpočet z finančnej analýzy (1 800 €/rok). Opiera sa o organickú zdieľateľnosť v lokálnych komunitách namiesto nákladných plošných kampaní.',
  },
  {
    title: 'Prekonanie nedôvery občanov',
    detail:
      'Najväčšou bariérou je pocit, že „nahlásenie aj tak nikto nerieši“. Vizuálny dôkaz Pred / Po zo známej ulice okamžite buduje dôveru a motivuje k prvému nahláseniu.',
  },
  {
    title: 'Dvojitý efekt: občania aj samosprávy',
    detail:
      'Vysoké zapojenie obyvateľov v pilotnom meste vytvára najsilnejší sociálny dôkaz a referenciu pri rokovaniach s ďalšími slovenskými mestami.',
  },
];

const GUERILLA_BUDGET = [
  { item: 'Biologicky rozložiteľné kriedové spreje (3 ks)', cost: '18 €' },
  { item: 'Opakovane použiteľná vyrezaná šablóna s textom', cost: '8 €' },
  { item: 'Tlač QR kartičiek a papierových visačiek na lavičky/lampy', cost: '9 €' },
];

export const MarketingCampaign: React.FC<MarketingCampaignProps> = ({
  onBackToHome,
  onNavigateToModelKpi,
  onNavigateToGantt,
  onNavigateToBusiness,
  onNavigateToRisks,
  onNavigateToFinancial,
  onNavigateToCommunication,
}) => {
  const [teamsMode, setTeamsMode] = useState(false);
  const [posterLightboxOpen, setPosterLightboxOpen] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_POST_TEXT);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2000);
    } catch {
      setCopiedCaption(false);
    }
  };

  return (
    <div
      className={`min-h-screen bg-[#0B1120] text-slate-100 print:bg-white print:text-slate-900 ${
        teamsMode ? 'py-6' : 'py-12 md:py-16'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 print:space-y-6">
        {/* Header & Utility Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800 print:border-slate-300 print:pb-4">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-fuchsia-400 print:text-slate-700">
              <Megaphone className="w-3.5 h-3.5" />
              <span>Marketingová kampaň · Ideal City (IDC)</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white print:text-slate-900">
              Marketingová kampaň projektu Ideal City
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed print:text-slate-700">
              Cieľová skupina, hyper-lokálna obsahová stratégia „Pred a Po“, originálny
              propagačný plagát a nízkonákladová guerilla kampaň zosúladená s pilotným nasadením
              a rozpočtom projektu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
            <button
              onClick={() => setTeamsMode(!teamsMode)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                teamsMode
                  ? 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/50'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white hover:border-slate-600'
              }`}
            >
              {teamsMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{teamsMode ? 'Štandardný režim' : 'Režim pre Teams'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Tlač / PDF</span>
            </button>
          </div>
        </div>

        {/* Top Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-4 print:gap-3">
          <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-4 sm:p-5 print:bg-slate-50 print:border-slate-300">
            <div className="text-xs font-medium text-slate-400 print:text-slate-600">
              Marketingový rozpočet
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-emerald-400 tabular-nums print:text-slate-900">
              150 €/mes.
            </div>
            <div className="mt-1 text-xs text-slate-500 print:text-slate-600">
              1 800 €/rok (podľa finančnej analýzy)
            </div>
          </div>

          <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-4 sm:p-5 print:bg-slate-50 print:border-slate-300">
            <div className="text-xs font-medium text-slate-400 print:text-slate-600">
              Cieľové segmenty
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums print:text-slate-900">
              B2C + B2G
            </div>
            <div className="mt-1 text-xs text-slate-500 print:text-slate-600">
              Občania (20 – 55 r.) a mestá (20 – 80 tis.)
            </div>
          </div>

          <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-4 sm:p-5 print:bg-slate-50 print:border-slate-300">
            <div className="text-xs font-medium text-slate-400 print:text-slate-600">
              Hlavný prísľub kampane
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-cyan-400 tabular-nums print:text-slate-900">
              2 kliky · ≤ 30 s
            </div>
            <div className="mt-1 text-xs text-slate-500 print:text-slate-600">
              AI deduplikácia + tepelná mapa opráv
            </div>
          </div>

          <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-4 sm:p-5 print:bg-slate-50 print:border-slate-300">
            <div className="text-xs font-medium text-slate-400 print:text-slate-600">
              Náklady guerilla akcie
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-fuchsia-400 tabular-nums print:text-slate-900">
              ~35 €
            </div>
            <div className="mt-1 text-xs text-slate-500 print:text-slate-600">
              Zmývateľná krieda, šablóna a QR štítky
            </div>
          </div>
        </div>

        {/* SECTION 1: Cieľová skupina */}
        <section id="mkt-audience" className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-fuchsia-500/15 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400 shrink-0 print:bg-slate-100 print:border-slate-300 print:text-slate-800">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white print:text-slate-900">
                1. Cieľová skupina
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 print:text-slate-600">
                Dvojstranné zacielenie: aktívni obyvatelia pilotného mesta ako koncoví používatelia a samosprávy ako platiaci zákazníci
              </p>
            </div>
          </div>

          <div className="bg-[#0D1526] border border-slate-800 rounded-xl overflow-hidden print:bg-white print:border-slate-300">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/80 border-b border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400 print:bg-slate-100 print:border-slate-300 print:text-slate-700">
                    <th className="py-3.5 px-4 w-[18%]">Segment</th>
                    <th className="py-3.5 px-4 w-[28%]">Charakteristika, záujmy a správanie</th>
                    <th className="py-3.5 px-4 w-[25%]">Hlavné potreby</th>
                    <th className="py-3.5 px-4 w-[29%]">Kde ich oslovíme</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-sm print:divide-slate-200">
                  {AUDIENCE_ROWS.map((row) => (
                    <tr
                      key={row.segment}
                      className="align-top hover:bg-slate-900/40 transition-colors print:hover:bg-transparent"
                    >
                      <td className="py-4 px-4">
                        <div className="font-semibold text-white print:text-slate-900">
                          {row.segment}
                        </div>
                        <div
                          className={`mt-1 text-xs font-mono font-medium ${
                            row.tier.startsWith('Primárna')
                              ? 'text-emerald-400 print:text-emerald-700'
                              : 'text-cyan-400 print:text-cyan-700'
                          }`}
                        >
                          {row.tier}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-300 leading-relaxed print:text-slate-800">
                        {row.profile}
                      </td>
                      <td className="py-4 px-4 text-slate-300 leading-relaxed print:text-slate-800">
                        {row.needs}
                      </td>
                      <td className="py-4 px-4 text-slate-300 leading-relaxed print:text-slate-800">
                        {row.channels}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 2: Marketingová stratégia */}
        <section id="mkt-strategy" className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 print:bg-slate-100 print:border-slate-300 print:text-slate-800">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white print:text-slate-900">
                2. Marketingová stratégia
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 print:text-slate-600">
                Hyper-lokálny obsahový marketing „Pred a Po“ (Before &amp; After) spojený s pilotným nasadením v meste
              </p>
            </div>
          </div>

          <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-6 space-y-6 print:bg-white print:border-slate-300">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 print:text-emerald-700">
                Zvolená stratégia
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
                Hyper-lokálny obsahový marketing „Pred a Po“ na sociálnych sieťach s B2G presahom
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-4xl print:text-slate-800">
                Namiesto všeobecnej reklamy ukážeme obyvateľom konkrétne a overiteľné opravy priamo z ulíc
                pilotného mesta. Obsah distribuujeme cez krátke videá (Instagram Reels, TikTok) a
                lokálne Facebook skupiny, zatiaľ čo namerané dáta z pilotu využijeme ako B2G
                referenciu na LinkedIn pre ďalšie slovenské samosprávy.
              </p>
            </div>

            {/* 3 Execution Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80 print:border-slate-200">
              {STRATEGY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 space-y-2 print:bg-slate-50 print:border-slate-300"
                >
                  <div className="font-mono text-xs font-bold text-emerald-400 tabular-nums print:text-emerald-700">
                    KROK {item.step}
                  </div>
                  <div className="font-semibold text-sm text-white print:text-slate-900">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed print:text-slate-700">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* 3 Justifications */}
            <div className="pt-2 border-t border-slate-800/80 space-y-3 print:border-slate-200">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-700">
                Prečo je táto stratégia vhodná a efektívna
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {STRATEGY_REASONS.map((reason) => (
                  <div key={reason.title} className="space-y-1.5">
                    <div className="text-sm font-semibold text-white print:text-slate-900">
                      {reason.title}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed print:text-slate-700">
                      {reason.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Grafický propagačný výstup */}
        <section id="mkt-visual" className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 print:bg-slate-100 print:border-slate-300 print:text-slate-800">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white print:text-slate-900">
                3. Grafický propagačný výstup
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 print:text-slate-600">
                Originálny propagačný plagát A3 / digitálny vizuál (3:4) pre verejný priestor a sociálne siete
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Poster Frame */}
            <div className="lg:col-span-5 bg-[#0D1526] border border-slate-800 rounded-xl p-4 space-y-3 print:bg-white print:border-slate-300">
              <div className="relative group rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                <img
                  src={posterImg}
                  alt="Propagačný plagát Ideal City – Štve ťa výtlk? Oprav ho na 2 kliky."
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-cover"
                />
                <button
                  onClick={() => setPosterLightboxOpen(true)}
                  className="print:hidden absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-medium border border-slate-700 backdrop-blur-sm transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Zväčšiť</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 print:hidden">
                <span className="text-xs text-slate-400 font-mono">
                  Formát 3:4 · A3 tlač / Instagram
                </span>
                <a
                  href={posterImg}
                  download="Ideal_City_Plagat_Marketing.jpg"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Stiahnuť plagát (JPG)</span>
                </a>
              </div>
            </div>

            {/* Concept, Social Copy & AI Transparency */}
            <div className="lg:col-span-7 space-y-5">
              {/* Creative Concept */}
              <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-5 space-y-3 print:bg-white print:border-slate-300">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 print:text-cyan-700">
                  Kreatívny koncept výstupu
                </div>
                <h3 className="font-display text-lg font-bold text-white print:text-slate-900">
                  „Štve ťa výtlk? Oprav ho na 2 kliky.“
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800">
                  Plagát využíva diagonálny vizuálny kontrast <strong>Pred → Po</strong>: v ľavej
                  dolnej časti je realistický výtlk zameraný AI rámikom, v pravej hornej časti
                  opravená ulica s bodmi tepelnej mapy. Centrálnym prvkom je smartfón s reálnym
                  rozhraním <strong>Ideal City</strong> (tlačidlo <em>Nahlásiť na 2 kliky</em>,
                  štítok <em>AI: Duplicita zlúčená</em> a stav <em>Opravené ✓</em>) doplnený o
                  3 stručné benefity a QR kód na webovú platformu.
                </p>
              </div>

              {/* Accompanying Social Media Copy */}
              <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-5 space-y-3 print:bg-white print:border-slate-300">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 print:text-emerald-700">
                    Sprievodný príspevok na Instagram / Facebook
                  </div>
                  <button
                    onClick={handleCopyCaption}
                    className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 transition-colors"
                  >
                    {copiedCaption ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Skopírované</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Kopírovať text</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-slate-950/70 border border-slate-800/90 rounded-lg p-4 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line font-sans print:bg-slate-50 print:border-slate-300 print:text-slate-800">
                  {SOCIAL_POST_TEXT}
                </div>
              </div>

              {/* Transparent AI Usage Note */}
              <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-5 space-y-2 print:bg-slate-50 print:border-slate-300">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 print:text-slate-800">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 print:text-slate-700" />
                  <span>Transparentné uvedenie použitia generatívnej AI</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed print:text-slate-700">
                  Kreatívny nápad (vizuálny kontrast <em>Pred / Po</em>, štruktúru plagátu,
                  slovenské slogany aj prepojenie na funkcie platformy Ideal City) navrhol
                  projektový tím. Na vygenerovanie vizuálneho základu plagátu bol použitý nástroj{' '}
                  <strong className="text-slate-200 print:text-slate-900">Google Gemini</strong>{' '}
                  podľa autorského zadania; tím následne skontroloval všetky texty, slovenskú
                  diakritiku a pripravil finálnu verziu na doplnenie funkčného QR kódu pre pilotné
                  mesto.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Guerilla marketing */}
        <section id="mkt-guerilla" className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 print:bg-slate-100 print:border-slate-300 print:text-slate-800">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white print:text-slate-900">
                4. Guerilla marketing
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 print:text-slate-600">
                Netradičná, ekologická a nízkonákladová akcia priamo v uliciach pilotného mesta
              </p>
            </div>
          </div>

          <div className="bg-[#0D1526] border border-slate-800 rounded-xl p-6 space-y-6 print:bg-white print:border-slate-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800/80 print:border-slate-200">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-amber-400 print:text-amber-700">
                  Kampaň vo verejnom priestore
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5 print:text-slate-900">
                  „Kriedový rámik okolo problému“ (Nahlás ma za 20 sekúnd)
                </h3>
              </div>
              <div className="font-mono text-sm font-semibold text-emerald-400 tabular-nums print:text-emerald-700">
                Odhadovaný rozpočet: ~35 €
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Ako funguje
                </div>
                <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800">
                  Tím pomocou vyrezanej šablóny a{' '}
                  <strong className="text-white print:text-slate-900">
                    biologicky rozložiteľného kriedového spreja
                  </strong>{' '}
                  (zmyje sa prvým dažďom, nepoškodzuje majetok) vyznačí výrazný zelený rámik priamo
                  okolo reálneho výtlku či rozbitej dlažby s textom:{' '}
                  <em>„Štve ťa tento výtlk? Naskenuj a nahlás ho na 2 kliky → Ideal City“</em>. Na
                  zlomenú lavičku alebo nefunkčnú lampu sa zavesí snímateľný papierový štítok s QR
                  kódom.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Kde sa realizuje
                </div>
                <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800">
                  Na frekventovaných a dlhodobo viditeľných problémových miestach v pilotnom meste
                  — pri zastávkach MHD, na hlavných peších ťahoch na sídliskách, pri cyklochodníkoch
                  a v okolí stredných či vysokých škôl.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Prečo bude účinná
                </div>
                <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800">
                  Osloví obyvateľa <strong>presne v momente frustrácie</strong>, keď problém vidí
                  na vlastné oči. Netradičné označenie okamžite vzbudí zvedavosť, ľudia si ho fotia
                  a zdieľajú v lokálnych Facebook skupinách a Instagram Stories, čo prináša silný
                  organický dosah za minimálne náklady.
                </p>
              </div>
            </div>

            {/* Compact Budget Breakdown */}
            <div className="pt-4 border-t border-slate-800/80 print:border-slate-200">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 print:text-slate-700">
                Orientačný rozpočet guerilla akcie
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {GUERILLA_BUDGET.map((entry) => (
                  <div
                    key={entry.item}
                    className="flex items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs print:bg-slate-50 print:border-slate-300"
                  >
                    <span className="text-slate-300 print:text-slate-800">{entry.item}</span>
                    <span className="font-mono font-semibold text-emerald-400 tabular-nums shrink-0 print:text-slate-900">
                      {entry.cost}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cross-Tab Navigation Footer (hidden in Teams mode & print) */}
        {!teamsMode && (
          <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <button
              onClick={onBackToHome}
              className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              &larr; Späť na prezentáciu projektu
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={onNavigateToModelKpi}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-emerald-300 transition-colors"
              >
                <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Model &amp; KPI</span>
              </button>
              <button
                onClick={onNavigateToGantt}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-amber-300 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Gantt</span>
              </button>
              <button
                onClick={onNavigateToBusiness}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Business Case</span>
              </button>
              <button
                onClick={onNavigateToRisks}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-rose-300 transition-colors"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>Riziká</span>
              </button>
              <button
                onClick={onNavigateToFinancial}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-emerald-300 transition-colors"
              >
                <Coins className="w-3.5 h-3.5 text-emerald-400" />
                <span>Financie</span>
              </button>
              <button
                onClick={onNavigateToCommunication}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-indigo-300 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                <span>Komunikácia</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox for Poster */}
      {posterLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 print:hidden"
          onClick={() => setPosterLightboxOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-xs text-slate-300">
              <span className="font-mono">Ideal City – Propagačný plagát (3:4)</span>
              <div className="flex items-center gap-2">
                <a
                  href={posterImg}
                  download="Ideal_City_Plagat_Marketing.jpg"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Stiahnuť JPG</span>
                </a>
                <button
                  onClick={() => setPosterLightboxOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  aria-label="Zavrieť náhľad"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <img
              src={posterImg}
              alt="Propagačný plagát Ideal City – zväčšený náhľad"
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto rounded-xl border border-slate-700 shadow-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
