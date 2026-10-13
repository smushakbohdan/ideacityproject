import React from 'react';
import { Link2, TrendingUp } from 'lucide-react';

export const SwotAnalysis: React.FC = () => {
  return (
    <div id="swot" className="mt-16 pt-12 border-t border-slate-800">
      
      {/* Section Header */}
      <div className="max-w-3xl mb-8">
        <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
          Strategická analýza projektu
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
          SWOT Analýza: Ideal City
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          Identifikácia kľúčových interných faktorov (silné a slabé stránky) a externého prostredia (príležitosti a hrozby), ktoré ovplyvňujú úspešnosť a udržateľnosť platformy v mestskom ekosystéme.
        </p>
      </div>

      {/* Main SWOT Card Styled Exactly as the Reference Board */}
      <div className="rounded-3xl border-2 border-cyan-500/40 bg-[#060D20] p-6 sm:p-10 shadow-[0_0_60px_rgba(6,182,212,0.14)] relative overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/5 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/5 blur-3xl pointer-events-none rounded-full" />

        {/* Board Top Header Lockup */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-cyan-500/30">
          
          {/* Left Brand Lockup */}
          <div className="flex items-center gap-4">
            {/* City + Pin Vector Icon */}
            <div className="w-13 h-13 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-inner">
              <svg className="w-8 h-8 text-cyan-400 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {/* Buildings */}
                <path d="M3 21h18" />
                <path d="M5 21V9a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v12" />
                <path d="M11 21V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16" />
                <path d="M7 12h.01" />
                <path d="M7 16h.01" />
                <path d="M13 8h.01" />
                <path d="M13 12h.01" />
                <path d="M13 16h.01" />
                {/* Location Pin */}
                <path d="M19 10a2.5 2.5 0 0 0-2.5-2.5C15.1 7.5 14 9.4 14 11c0 1.8 2.5 4.5 2.5 4.5s2.5-2.7 2.5-4.5A2.5 2.5 0 0 0 19 10z" fill="currentColor" fillOpacity="0.2" />
                <circle cx="16.5" cy="10" r="1" fill="currentColor" />
              </svg>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                Ideal <span className="text-cyan-400">City</span>
              </h3>
              <p className="text-xs sm:text-sm text-cyan-300 font-medium mt-0.5">
                AI platforma pre mestské opravy
              </p>
            </div>
          </div>

          {/* Right SWOT Badge */}
          <div className="flex items-center gap-5 sm:border-l sm:border-cyan-500/40 sm:pl-8">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.2em] text-cyan-400 uppercase">
              SWOT ANALÝZA
            </span>
          </div>
        </div>

        {/* 2x2 Quadrants Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 mt-8">
          
          {/* ========================================================= */}
          {/* QUADRANT S: Silné stránky                                  */}
          {/* ========================================================= */}
          <div className="rounded-2xl border border-cyan-500/40 bg-[#07132B]/85 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between hover:border-cyan-400/60 transition-colors shadow-lg shadow-cyan-950/40">
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between pb-5 border-b border-cyan-500/20">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-cyan-400 text-slate-950 font-black text-xl flex items-center justify-center shrink-0 shadow-md shadow-cyan-400/25">
                    S
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Silné stránky
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-400 font-medium italic mt-0.5">
                      Čo nám dáva výhodu?
                    </p>
                  </div>
                </div>

                {/* Bicep / Muscle Icon in cyan */}
                <div className="text-cyan-400 p-1.5 shrink-0" title="Sila a výhoda">
                  <svg className="w-8 h-8 text-cyan-400 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 13a4 4 0 0 1 4-4h2a3 3 0 0 1 3 3v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-6a5 5 0 0 1-5-5v-1z" />
                    <path d="M10 9a3 3 0 0 1 6 0" />
                    <path d="M8 17h4" />
                  </svg>
                </div>
              </div>

              {/* Items List */}
              <div className="mt-5 space-y-4">
                
                {/* Item 1 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    1
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      AI automaticky zlúčuje duplikáty podnetov
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Šetrí čas a znižuje počet rovnakých hlásení.
                    </div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    2
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Tepelná mapa ukazuje priority opráv
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Pomáha efektívne plánovať a riešiť najdôležitejšie problémy.
                    </div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    3
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Jednoduché rozhranie – 2 kliky na odoslanie
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Rýchle a intuitívne pre všetkých používateľov.
                    </div>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    4
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Transparentnosť pre občanov
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Každý môže vidieť, čo sa deje a ako postupujú opravy.
                    </div>
                  </div>
                </div>

                {/* Item 5 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    5
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Možnosť sledovať stav opravy v reálnom čase
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Zvyšuje dôveru a angažovanosť občanov.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* QUADRANT W: Slabé stránky                                  */}
          {/* ========================================================= */}
          <div className="rounded-2xl border border-cyan-500/40 bg-[#07132B]/85 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between hover:border-cyan-400/60 transition-colors shadow-lg shadow-cyan-950/40">
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between pb-5 border-b border-cyan-500/20">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-cyan-400 text-slate-950 font-black text-xl flex items-center justify-center shrink-0 shadow-md shadow-cyan-400/25">
                    W
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Slabé stránky
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-400 font-medium italic mt-0.5">
                      Čo nás môže brzdiť?
                    </p>
                  </div>
                </div>

                {/* Chain Link Icon in cyan */}
                <div className="text-cyan-400 p-1.5 shrink-0" title="Obmedzenia a závislosti">
                  <Link2 className="w-8 h-8 text-cyan-400" />
                </div>
              </div>

              {/* Items List */}
              <div className="mt-5 space-y-4">
                
                {/* Item 1 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    1
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Závislosť od kvality vstupných dát
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Nekvalitné alebo neúplné dáta môžu skresliť výsledky AI.
                    </div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    2
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Potreba integrácie s mestskými systémami
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Vyžaduje spoluprácu s viacerými inštitúciami a technológiami.
                    </div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    3
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Vysoké počiatočné náklady na AI vývoj
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Vývoj a trénovanie modelov je finančne náročné.
                    </div>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    4
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Obmedzené technické znalosti používateľov
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Nie všetci obyvatelia vedia efektívne využívať digitálne nástroje.
                    </div>
                  </div>
                </div>

                {/* Item 5 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    5
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Potreba pravidelnej údržby databázy
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Dáta je potrebné neustále aktualizovať a overovať.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* QUADRANT O: Príležitosti                                  */}
          {/* ========================================================= */}
          <div className="rounded-2xl border border-cyan-500/40 bg-[#07132B]/85 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between hover:border-cyan-400/60 transition-colors shadow-lg shadow-cyan-950/40">
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between pb-5 border-b border-cyan-500/20">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-cyan-400 text-slate-950 font-black text-xl flex items-center justify-center shrink-0 shadow-md shadow-cyan-400/25">
                    O
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Príležitosti
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-400 font-medium italic mt-0.5">
                      Čo môžeme využiť?
                    </p>
                  </div>
                </div>

                {/* Trending Up Analytics Icon in cyan */}
                <div className="text-cyan-400 p-1.5 shrink-0" title="Príležitosti rastu">
                  <TrendingUp className="w-8 h-8 text-cyan-400" />
                </div>
              </div>

              {/* Items List */}
              <div className="mt-5 space-y-4">
                
                {/* Item 1 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    1
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Partnerstvo s mestskými úradmi
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Získať podporu, dáta a dôveryhodnosť.
                    </div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    2
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Rozšírenie do ďalších miest a krajín
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Stále väčší trh a väčší dopad.
                    </div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    3
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Prediktívne AI modely pre plánovanie opráv
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Umožniť proaktívne riešenia namiesto len reakcií.
                    </div>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    4
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Grantové financovanie z EÚ
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Podpora inovácií a digitálneho rozvoja miest.
                    </div>
                  </div>
                </div>

                {/* Item 5 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    5
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Spolupráca s univerzitami na výskume
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Prístup k odborným znalostiam a novým technológiám.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* QUADRANT T: Hrozby                                        */}
          {/* ========================================================= */}
          <div className="rounded-2xl border border-cyan-500/40 bg-[#07132B]/85 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between hover:border-cyan-400/60 transition-colors shadow-lg shadow-cyan-950/40">
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between pb-5 border-b border-cyan-500/20">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-cyan-400 text-slate-950 font-black text-xl flex items-center justify-center shrink-0 shadow-md shadow-cyan-400/25">
                    T
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Hrozby
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-400 font-medium italic mt-0.5">
                      Čo by nám mohlo uškodiť?
                    </p>
                  </div>
                </div>

                {/* Shield with Lock Icon in cyan */}
                <div className="text-cyan-400 p-1.5 shrink-0" title="Riziká a hrozby">
                  <svg className="w-8 h-8 text-cyan-400 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <rect x="9" y="11" width="6" height="5" rx="1" fill="currentColor" fillOpacity="0.2" />
                    <path d="M10 11V9a2 2 0 0 1 4 0v2" />
                  </svg>
                </div>
              </div>

              {/* Items List */}
              <div className="mt-5 space-y-4">
                
                {/* Item 1 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    1
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Konkurencia zo štátnych portálov
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Väčšie a etablované systémy môžu ponúknuť podobné služby.
                    </div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    2
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Nízka digitálna gramotnosť obyvateľov
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Môže viesť k malému využitiu platformy.
                    </div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    3
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Riziká kyberbezpečnosti
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Hrozba únikov dát a zneužitia systému.
                    </div>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    4
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Nedostatok politickej podpory
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Môže obmedziť financovanie a rozvoj projektu.
                    </div>
                  </div>
                </div>

                {/* Item 5 */}
                <div className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    5
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Možné zneužitie dát používateľov
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Riziko neoprávneného prístupu a komerčného využitia.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Card Footer note */}
        <div className="mt-8 pt-6 border-t border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-cyan-300 font-medium">Strategická analýza spracovaná pre akademické a dotačné posúdenie projektu</span>
          </div>
          <div className="font-mono text-cyan-400/80 text-[11px]">
            5 kľúčových faktorov v každej kategórii (S · W · O · T)
          </div>
        </div>

      </div>

    </div>
  );
};
