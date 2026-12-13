import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES, NEW_OPPORTUNITIES, NewOpportunityItem } from '../data/proposalData';
import { EditorialImage } from './CoffeeMotionVisuals';

export function NewOpportunitiesSection() {
  const [categoryFilter, setCategoryFilter] = useState<'all' | NewOpportunityItem['category']>('all');
  const [selectedId, setSelectedId] = useState<string>(NEW_OPPORTUNITIES[0].id);

  const { scrollYProgress } = useScroll();
  const parallaxShift = useTransform(scrollYProgress, [0.3, 0.7], [-14, 14]);

  const visibleItems =
    categoryFilter === 'all'
      ? NEW_OPPORTUNITIES
      : NEW_OPPORTUNITIES.filter((item) => item.category === categoryFilter);

  const selectedOpportunity =
    NEW_OPPORTUNITIES.find((item) => item.id === selectedId) ?? NEW_OPPORTUNITIES[0];

  return (
    <section
      id="opportunities"
      className="relative overflow-hidden bg-[#FBF8F3] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#C87D3B]">
              05. NEW MARKETING OPPORTUNITIES
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#160E0A] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Ten experiential &amp; retention levers to turn ESC into a Bandra ritual
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter New Opportunities"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1F1510]/10 bg-[#F3ECE1] p-1.5"
          >
            {(
              [
                { id: 'all', label: 'All Initiatives (10)' },
                { id: 'experiential', label: 'Experiential' },
                { id: 'retention', label: 'Retention' },
                { id: 'community', label: 'Community & Brand' },
              ] as const
            ).map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#B8743B] ${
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

        {/* Parallax Food & Café Photography Strip */}
        <motion.div
          style={{ y: parallaxShift }}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          <div className="group relative overflow-hidden rounded-2xl border border-[#1F1510]/10">
            <EditorialImage
              src={IMAGES.coffeeFlight}
              alt="Specialty coffee flight tasting board with espresso tonic, cold brew, pour-over, and almond pastry"
              aspectClass="aspect-[4/3]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1510]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 text-[#FAF6F0]">
              <p className="text-xs font-medium text-[#D4945A]">Afternoon Ticket Driver</p>
              <p className="mt-0.5 font-display text-xl font-semibold">
                Coffee Flight Experience &amp; Workshops
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-[#1F1510]/10">
            <EditorialImage
              src={IMAGES.deliSpread}
              alt="Toasted sourdough focaccia sandwich, iced caramel oat latte, and warm cardamom morning bun"
              aspectClass="aspect-[4/3]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1510]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 text-[#FAF6F0]">
              <p className="text-xs font-medium text-[#D4945A]">Weekday Ritual Engine</p>
              <p className="mt-0.5 font-display text-xl font-semibold">
                ESC Work Club &amp; Smart Receipt Pairing
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-[#1F1510]/10">
            <EditorialImage
              src={IMAGES.bandraExterior}
              alt="Boutique specialty coffee and deli café storefront in Bandra Mumbai at golden hour"
              aspectClass="aspect-[4/3]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1510]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 text-[#FAF6F0]">
              <p className="text-xs font-medium text-[#D4945A]">Neighbourhood Footprint</p>
              <p className="mt-0.5 font-display text-xl font-semibold">
                Local Brand Collabs &amp; Beyond Four Walls
              </p>
            </div>
          </div>
        </motion.div>

        {/* Interactive 10 Initiatives Grid + Active Initiative Playbook */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {visibleItems.map((item) => {
              const active = item.id === selectedOpportunity.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`glass-light flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#B8743B] ${
                    active
                      ? 'ring-2 ring-[#B8743B] bg-[#FFFDF9]'
                      : 'hover:-translate-y-0.5 hover:border-[#B8743B]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6B5B51]">
                      <span className="font-mono-tabular font-medium text-[#B8743B]">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.categoryLabel}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1F1510]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B392E]">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-[#556149]">
                    {active ? 'Viewing execution plan' : 'Select for execution detail'}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Sticky Initiative Playbook Panel */}
          <div className="lg:col-span-4">
            <div className="glass-light sticky top-24 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs text-[#6B5B51]">
                <span className="font-mono-tabular font-semibold text-[#B8743B]">
                  {selectedOpportunity.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedOpportunity.categoryLabel}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-semibold text-[#1F1510]">
                {selectedOpportunity.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#3B2D24]">
                {selectedOpportunity.summary}
              </p>

              <div className="mt-6 space-y-5 border-t border-[#1F1510]/10 pt-5">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#B8743B]">
                    STRATEGIC HOOK
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#221712]">
                    {selectedOpportunity.hook}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#556149]">
                    EXECUTION MECHANIC
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#221712]">
                    {selectedOpportunity.execution}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#6B5B51]">
                    COMMERCIAL OUTCOME
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#221712]">
                    {selectedOpportunity.expectedImpact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
