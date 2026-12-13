import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, CheckCircle2, Info, Target } from 'lucide-react';
import {
  KPI_INDICATORS,
  KpiIndicator,
  PAID_MEDIA_CHANNELS,
  ROADMAP_PHASES,
} from '../data/proposalData';

export function BudgetRoadmapKpiSection() {
  const [activeChannelId, setActiveChannelId] = useState(PAID_MEDIA_CHANNELS[0].id);
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [kpiFilter, setKpiFilter] = useState<'all' | KpiIndicator['sourceGroup']>('all');

  const activeChannel =
    PAID_MEDIA_CHANNELS.find((c) => c.id === activeChannelId) ?? PAID_MEDIA_CHANNELS[0];

  const activePhase = ROADMAP_PHASES[activePhaseIdx];

  const filteredKpis =
    kpiFilter === 'all'
      ? KPI_INDICATORS
      : KPI_INDICATORS.filter((k) => k.sourceGroup === kpiFilter);

  const channelBarColors: Record<string, string> = {
    'meta-discovery': 'bg-[#C87D3B]',
    'meta-product': 'bg-[#7F4D2A]',
    'google-search': 'bg-[#4D5C40]',
    retargeting: 'bg-[#1F140E]',
  };

  return (
    <>
      {/* SECTION 07: PAID MARKETING STRATEGY */}
      <section
        id="paid-media"
        className="relative bg-[#FBF8F3] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#C87D3B]">
              07. PAID MARKETING STRATEGY
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#160E0A] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Illustrative ₹20,000 monthly media budget allocation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C4C42]">
              Every rupee is ring-fenced by funnel intent—prioritising 3 km Bandra local discovery
              and high-intent Google Search while keeping warm retargeting protected.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Animated Budget Visualizer */}
            <div className="glass-light rounded-2xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F1510]/10 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#6B5B51]">
                    Illustrative Monthly Platform Spend
                  </p>
                  <p className="font-mono-tabular mt-1 text-3xl font-semibold text-[#1F1510] sm:text-4xl">
                    ₹20,000 <span className="text-base font-normal text-[#6B5B51]">/ month</span>
                  </p>
                </div>
                <p className="text-xs font-medium text-[#556149]">
                  4 dedicated channels · 100% platform-direct
                </p>
              </div>

              {/* Animated Stacked Proportional Bar */}
              <div
                aria-label="Proportional media spend breakdown"
                className="mt-6 flex h-4 w-full overflow-hidden rounded-full bg-[#E7DDD0]"
              >
                {PAID_MEDIA_CHANNELS.map((ch, idx) => (
                  <motion.button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChannelId(ch.id)}
                    aria-label={`${ch.name}: ₹${ch.budget.toLocaleString('en-IN')} (${ch.sharePercent}%)`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: `${ch.sharePercent}%`,
                      transformOrigin: 'left center',
                    }}
                    className={`h-full transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-[#1F1510] ${
                      channelBarColors[ch.id]
                    }`}
                  />
                ))}
              </div>

              {/* Interactive Channel Rows with Animated Bars */}
              <div className="mt-7 space-y-3.5">
                {PAID_MEDIA_CHANNELS.map((channel, index) => {
                  const isActive = channel.id === activeChannel.id;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setActiveChannelId(channel.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#B8743B] ${
                        isActive
                          ? 'border-[#B8743B] bg-[#FFFDF9] shadow-sm'
                          : 'border-[#1F1510]/10 bg-[#FAF6F0]/60 hover:border-[#B8743B]/45'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${channelBarColors[channel.id]}`}
                          />
                          <span className="text-sm font-semibold text-[#1F1510]">
                            {channel.name}
                          </span>
                        </div>
                        <div className="font-mono-tabular flex items-center gap-3 text-sm font-semibold text-[#1F1510]">
                          <span>₹{channel.budget.toLocaleString('en-IN')}</span>
                          <span className="text-xs font-normal text-[#6B5B51]">
                            ({channel.sharePercent}%)
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E7DDD0]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.15 + index * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{
                            width: `${channel.sharePercent}%`,
                            transformOrigin: 'left center',
                          }}
                          className={`h-full rounded-full ${channelBarColors[channel.id]}`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Channel Detail + Explicit Platform Spend Disclosure */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChannel.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="glass-light flex-1 rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between text-xs text-[#6B5B51]">
                    <span>{activeChannel.funnelRole}</span>
                    <span className="font-mono-tabular font-semibold text-[#B8743B]">
                      ₹{activeChannel.budget.toLocaleString('en-IN')} / mo
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#1F1510]">
                    {activeChannel.name}
                  </h3>

                  <div className="mt-5 space-y-4 border-t border-[#1F1510]/10 pt-5">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                        PRIMARY OBJECTIVE
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#221712]">
                        {activeChannel.objective}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                        TARGETING &amp; RADIUS
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#221712]">
                        {activeChannel.audience}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                        CREATIVE FORMATS
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#221712]">
                        {activeChannel.formats}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Explicit Budget Scope Disclosure */}
              <div className="rounded-2xl border border-[#556149]/30 bg-[#556149]/10 p-6">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#556149]" />
                  <div>
                    <p className="text-sm font-semibold text-[#1F1510]">
                      Budget Scope &amp; Platform Transparency
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3B2D24]">
                      The ₹20,000 monthly figure above represents pure advertising spend paid
                      directly to Meta and Google platforms. It explicitly excludes creator fees,
                      content production, print collateral (cup sleeves, Christmas Passports, smart
                      receipt design), software/loyalty technology, and strategist professional
                      fees.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: 30/60/90 DAY ROADMAP */}
      <section
        id="roadmap"
        className="relative border-t border-[#160E0A]/10 bg-[#EFE7DA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#C87D3B]">
              08. 30 / 60 / 90 DAY ROADMAP
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#160E0A] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Phased rollout from attribution hygiene to off-premise expansion
            </h2>
          </div>

          {/* Interactive 3-Phase Timeline Selector */}
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {ROADMAP_PHASES.map((phase, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`glass-light flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#B8743B] ${
                    active
                      ? 'ring-2 ring-[#B8743B] bg-[#FFFDF9]'
                      : 'hover:-translate-y-0.5 hover:border-[#B8743B]/45'
                  }`}
                >
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold text-[#B8743B]">
                      {phase.window}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1F1510]">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C4C42]">
                      {phase.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1F1510]/10 pt-3 text-xs font-semibold">
                    <span className={active ? 'text-[#B8743B]' : 'text-[#556149]'}>
                      {active ? 'Active roadmap phase' : 'Inspect deliverables'}
                    </span>
                    <span className="font-mono-tabular text-[#6B5B51]">0{idx + 1} / 03</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Roadmap Phase Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="glass-light mt-6 grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#B8743B]">
                    {activePhase.window}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#1F1510]">
                    {activePhase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3B2D24]">
                    {activePhase.focus}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-[#556149]/25 bg-[#556149]/10 p-4">
                  <div className="flex items-start gap-2.5">
                    <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#556149]" />
                    <div>
                      <p className="text-xs font-semibold text-[#1F1510]">
                        Phase Exit Milestone Gate
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#3B2D24]">
                        {activePhase.milestoneGate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                  CONCRETE EXECUTION DELIVERABLES
                </p>
                <ul className="mt-4 space-y-3">
                  {activePhase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-[#1F1510]/10 bg-[#FAF6F0]/80 px-4 py-3 text-sm text-[#221712]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8743B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 09: MEASUREMENT DASHBOARD */}
      <section
        id="measurement"
        className="relative border-t border-[#160E0A]/10 bg-[#FBF8F3] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#C87D3B]">
                09. MEASUREMENT DASHBOARD
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#160E0A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Commercial accountability across every rupee spent
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4C42]">
                All eight indicators below are proposed tracking metrics designed to tie marketing
                activity directly to POS revenue, corporate reorders, and gross profit—with zero
                fabricated baseline claims.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter KPI Indicators by Attribution Source"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1F1510]/10 bg-[#F3ECE1] p-1.5"
            >
              {(
                [
                  { id: 'all', label: 'All Indicators (8)' },
                  { id: 'pos', label: 'POS & Loyalty' },
                  { id: 'qr-corporate', label: 'QR & Corporate' },
                  { id: 'paid-media', label: 'Paid Media & UTM' },
                ] as const
              ).map((tab) => {
                const active = kpiFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setKpiFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#B8743B] ${
                      active
                        ? 'bg-[#1F1510] text-[#FAF6F0]'
                        : 'text-[#4B392E] hover:bg-[#E7DDD0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 8 Proposed Tracking Indicator KPI Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredKpis.map((kpi) => (
              <div
                key={kpi.id}
                className="glass-light flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6B5B51]">
                    <span>{kpi.pillar}</span>
                    <BarChart3 className="h-4 w-4 text-[#B8743B]" />
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1F1510]">
                    {kpi.title}
                  </h3>

                  <p className="mt-2 font-mono-tabular text-xs font-medium text-[#556149]">
                    Proposed tracking indicator
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#3B2D24]">
                    {kpi.definition}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t border-[#1F1510]/10 pt-4 text-xs">
                  <p className="text-[#4B392E]">
                    <span className="font-semibold text-[#1F1510]">Source: </span>
                    {kpi.sourceLabel}
                  </p>
                  <p className="leading-relaxed text-[#6B5B51]">{kpi.attributionMethod}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
