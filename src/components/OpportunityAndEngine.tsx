import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  GROWTH_STRATEGIES,
  OPPORTUNITY_PILLARS,
  PillarKey,
} from '../data/proposalData';

export function OpportunityAndEngine() {
  const [selectedPillar, setSelectedPillar] = useState<PillarKey>('acquire');
  const [engineFilter, setEngineFilter] = useState<'all' | PillarKey>('all');
  const [expandedId, setExpandedId] = useState<string>(GROWTH_STRATEGIES[0].id);

  const activePillarData =
    OPPORTUNITY_PILLARS.find((p) => p.key === selectedPillar) ?? OPPORTUNITY_PILLARS[0];

  const filteredStrategies =
    engineFilter === 'all'
      ? GROWTH_STRATEGIES
      : GROWTH_STRATEGIES.filter((item) => item.pillar === engineFilter);

  const handleSelectPillar = (key: PillarKey) => {
    setSelectedPillar(key);
    setEngineFilter(key);
    const matching = GROWTH_STRATEGIES.find((item) => item.pillar === key);
    if (matching) {
      setExpandedId(matching.id);
    }
  };

  return (
    <>
      {/* SECTION 02: THE OPPORTUNITY */}
      <section id="opportunity" className="relative bg-[#FBF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#C87D3B]">
              02. THE OPPORTUNITY
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#160E0A] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Four strategic growth pillars to compound Bandra demand
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C4C42]">
              Select any pillar to inspect how this strategy preserves ESC’s strongest neighbourhood
              equities while fixing conversion, attribution, and retention leakage.
            </p>
          </div>

          {/* Interactive Glossy Glass Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OPPORTUNITY_PILLARS.map((pillar) => {
              const isSelected = selectedPillar === pillar.key;
              return (
                <motion.button
                  key={pillar.key}
                  type="button"
                  onClick={() => handleSelectPillar(pillar.key)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`glass-light group flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8743B] ${
                    isSelected
                      ? 'ring-2 ring-[#B8743B] bg-[#FFFDF9]/95'
                      : 'hover:border-[#B8743B]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-[#6B5B51]">
                      <span className="font-mono-tabular">{pillar.index}</span>
                      <span className="text-[#556149]">
                        {isSelected ? 'Selected pillar' : 'Inspect pillar'}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#1F1510]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#B8743B]">
                      {pillar.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#4B392E]">
                      {pillar.thesis}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1F1510]/10 pt-4 text-xs font-semibold text-[#1F1510]">
                    <span className="truncate">{pillar.keyAction}</span>
                    <ArrowRight
                      className={`ml-2 h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0.5 text-[#B8743B]'
                          : 'text-[#6B5B51] group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Pillar Audit & Commercial Lens Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillarData.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="glass-light mt-6 grid grid-cols-1 gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-3"
            >
              <div>
                <p className="text-xs font-medium text-[#6B5B51]">
                  {activePillarData.index} · Pillar Focus
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-[#1F1510]">
                  {activePillarData.title} — {activePillarData.tagline}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#556149]">
                  What We Preserve
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2D24]">
                  {activePillarData.auditPreserve}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#B8743B]">
                  Strategic Audit Fix
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2D24]">
                  {activePillarData.auditFix}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 03: THE GROWTH ENGINE */}
      <section
        id="growth-engine"
        className="relative border-t border-[#160E0A]/10 bg-[#EFE7DA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#C87D3B]">
                03. THE GROWTH ENGINE
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#160E0A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Nine core growth mechanisms, rebuilt for attribution
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4C42]">
                Every existing initiative from the proposal is retained and upgraded with clear
                operational mechanics and measurable POS or QR tracking.
              </p>
            </div>

            {/* Interactive Pillar Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter Growth Engine by Strategic Pillar"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1F1510]/10 bg-[#FAF6F0]/80 p-1.5"
            >
              {(
                [
                  { id: 'all', label: 'All (9)' },
                  { id: 'acquire', label: 'Acquire' },
                  { id: 'convert', label: 'Convert' },
                  { id: 'retain', label: 'Retain' },
                  { id: 'expand', label: 'Expand' },
                ] as const
              ).map((tab) => {
                const active = engineFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setEngineFilter(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#B8743B] ${
                      active
                        ? 'bg-[#1F1510] text-[#FAF6F0] shadow-sm'
                        : 'text-[#4B392E] hover:bg-[#E7DDD0]/60 hover:text-[#1F1510]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 9 Interactive Strategy Cards with WHAT / WHY / HOW / MEASUREMENT */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredStrategies.map((strategy) => {
              const isOpen = expandedId === strategy.id;
              return (
                <motion.article
                  key={strategy.id}
                  layout
                  className={`glass-light flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 ${
                    isOpen ? 'ring-1 ring-[#B8743B]/70 bg-[#FFFDF9]/95' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B5B51]">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular font-medium text-[#B8743B]">
                          {strategy.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{strategy.pillarLabel}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#1F1510]">
                      {strategy.title}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-[#556149]">
                      {strategy.auditNote}
                    </p>

                    <div className="mt-4 border-t border-[#1F1510]/10 pt-4">
                      <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                        WHAT
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#2D2019]">
                        {strategy.what}
                      </p>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-4 border-t border-[#1F1510]/10 pt-4">
                            <div>
                              <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                                WHY
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-[#3B2D24]">
                                {strategy.why}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                                HOW
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-[#3B2D24]">
                                {strategy.how}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold tracking-wide text-[#B8743B]">
                                MEASUREMENT
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-[#221712]">
                                {strategy.measurement}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : strategy.id)}
                    aria-expanded={isOpen}
                    className="mt-5 inline-flex min-h-[40px] items-center justify-between border-t border-[#1F1510]/10 pt-3 text-xs font-semibold text-[#1F1510] transition-colors hover:text-[#B8743B] focus-visible:outline-2 focus-visible:outline-[#B8743B]"
                  >
                    <span>{isOpen ? 'Hide Strategic Breakdown' : 'View WHY, HOW & Measurement'}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
