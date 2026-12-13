import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Sparkles } from 'lucide-react';
import {
  CHRISTMAS_ELEMENTS,
  CHRISTMAS_TIMELINE,
  ChristmasElement,
  IMAGES,
} from '../data/proposalData';
import { EditorialImage } from './CoffeeMotionVisuals';

export function ChristmasSection() {
  const [menuFilter, setMenuFilter] = useState<'all' | ChristmasElement['classification']>('all');
  const [selectedTimelineIdx, setSelectedTimelineIdx] = useState(0);

  const visibleElements =
    menuFilter === 'all'
      ? CHRISTMAS_ELEMENTS
      : CHRISTMAS_ELEMENTS.filter((item) => item.classification === menuFilter);

  const activeMilestone = CHRISTMAS_TIMELINE[selectedTimelineIdx];

  return (
    <section
      id="christmas"
      className="relative overflow-hidden bg-[#18100C] py-20 text-[#FBF8F3] sm:py-28"
    >
      {/* Subtle understated olive-pine & warm brass glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-[460px] w-[460px] rounded-full bg-[#4D5C40]/28 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-20 h-[440px] w-[440px] rounded-full bg-[#C87D3B]/22 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Hero Banner of Christmas Campaign */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-wider text-[#E3A364]">
                <span className="font-mono-tabular">06. CHRISTMAS CAMPAIGN 2026</span>
                <span aria-hidden="true">·</span>
                <span>DECEMBER 15 – 25</span>
              </div>

              <h2
                className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#FBF8F3] sm:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                THE ESC CHRISTMAS ESCAPE
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#EFE7DA]/90">
                An eleven-day festive hospitality campaign built around ESC’s specialty coffee,
                sandwiches, and freshly baked pastries—combining high-margin holiday rituals,
                corporate office drops, and a passport designed to bring December guests back in
                January.
              </p>
            </div>

            {/* Menu Clarity Callout: Proposed Products vs Existing Menu */}
            <div className="glass-dark mt-8 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D4945A]" />
                <div>
                  <p className="text-sm font-semibold text-[#FAF6F0]">
                    Operational Clarity: Proposed Additions vs. Existing Menu
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E7DDD0]/85">
                    To protect kitchen speed during peak December rush, only 2–3 limited-edition
                    festive brews and gift cards are introduced as{' '}
                    <span className="font-semibold text-[#D4945A]">proposed products</span>.
                    Christmas Dessert Pairings and Coffee Dates package{' '}
                    <span className="font-semibold text-[#9EB08B]">existing ESC menu items</span>{' '}
                    into higher-ticket festive bundles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#FAF6F0]/15 shadow-2xl">
              <EditorialImage
                src={IMAGES.christmas}
                alt="The ESC Christmas Escape spiced hazelnut mocha with star anise and dark chocolate yule pastry by candlelight"
                aspectClass="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1510]/85 via-[#1F1510]/15 to-transparent"
              />
              <div className="glass-dark absolute bottom-5 left-5 right-5 rounded-xl p-4">
                <p className="text-xs font-medium text-[#D4945A]">
                  Refined Holiday Identity · No Kitsch
                </p>
                <p className="mt-1 text-sm text-[#FAF6F0]">
                  Warm candlelight, muted olive pine, star anise aromatics, and tactile kraft &amp;
                  brass print collaterals.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls for Proposed vs Existing Menu vs Experiences */}
        <div className="mt-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] sm:text-3xl">
            Eight Festive Campaign Activations
          </h3>

          <div
            role="group"
            aria-label="Filter Christmas Activations by Menu Origin"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#FAF6F0]/12 bg-[#160F0B]/70 p-1.5"
          >
            {(
              [
                { id: 'all', label: 'All (8)' },
                { id: 'proposed', label: 'Proposed Products' },
                { id: 'existing', label: 'Existing Menu Pairings' },
                { id: 'experience', label: 'Experiences & B2B' },
              ] as const
            ).map((tab) => {
              const active = menuFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMenuFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4945A] ${
                    active
                      ? 'bg-[#B8743B] text-[#FAF6F0]'
                      : 'text-[#E7DDD0]/80 hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Festive Activation Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleElements.map((item) => {
            const originColor =
              item.classification === 'proposed'
                ? 'text-[#D4945A]'
                : item.classification === 'existing'
                  ? 'text-[#A6BA91]'
                  : 'text-[#E7DDD0]/80';

            return (
              <div
                key={item.id}
                className="glass-dark flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <p className={`text-xs font-semibold ${originColor}`}>
                    {item.classificationLabel}
                  </p>
                  <h4 className="mt-2.5 font-display text-2xl font-semibold text-[#FAF6F0]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#E7DDD0]/85">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#E7DDD0]/65">
                    {item.detail}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#FAF6F0]/10 pt-3 text-xs font-medium text-[#D4945A]">
                  {item.commercialPurpose}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive December 15-25 Campaign Timeline */}
        <div className="glass-dark mt-14 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#FAF6F0]/12 pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-[#E3A364]" />
              <h3 className="font-display text-2xl font-semibold text-[#FBF8F3] sm:text-3xl">
                December 15–25 Campaign Rollout Timeline
              </h3>
            </div>
            <p className="text-xs text-[#EFE7DA]/75">
              Select a campaign window to inspect daily execution
            </p>
          </div>

          {/* Interactive Date Windows */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {CHRISTMAS_TIMELINE.map((milestone, idx) => {
              const active = idx === selectedTimelineIdx;
              return (
                <button
                  key={milestone.date}
                  type="button"
                  onClick={() => setSelectedTimelineIdx(idx)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#D4945A] ${
                    active
                      ? 'border-[#D4945A] bg-[#B8743B]/25 text-[#FAF6F0]'
                      : 'border-[#FAF6F0]/12 bg-[#FAF6F0]/5 text-[#E7DDD0]/80 hover:border-[#FAF6F0]/30'
                  }`}
                >
                  <p className="font-mono-tabular text-xs font-semibold text-[#D4945A]">
                    {milestone.date}
                  </p>
                  <p className="mt-1 text-xs font-medium truncate">{milestone.phase}</p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.date}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid grid-cols-1 gap-6 border-t border-[#FAF6F0]/12 pt-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="font-mono-tabular text-xs font-medium text-[#D4945A]">
                  {activeMilestone.date} · {activeMilestone.phase}
                </p>
                <h4 className="mt-2 font-display text-3xl font-semibold text-[#FAF6F0]">
                  {activeMilestone.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#E7DDD0]/85">
                  {activeMilestone.focus}
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#D4945A]">
                  KEY DELIVERABLES
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeMilestone.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-3 rounded-xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 px-4 py-3 text-sm text-[#FAF6F0]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4945A]" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
