import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, QrCode, Building2 } from 'lucide-react';
import {
  CORPORATE_JOURNEY,
  CORPORATE_OFFERINGS,
  IMAGES,
} from '../data/proposalData';
import { EditorialImage } from './CoffeeMotionVisuals';

export function CorporateSection() {
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const currentStep = CORPORATE_JOURNEY[activeJourneyStep];

  return (
    <section
      id="corporate"
      className="relative overflow-hidden bg-[#160E0A] py-20 text-[#FBF8F3] sm:py-28"
    >
      {/* Ambient espresso & caramel glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-[480px] w-[480px] rounded-full bg-[#C87D3B]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 h-[360px] w-[360px] rounded-full bg-[#4D5C40]/22 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Showcase Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono-tabular text-xs font-medium tracking-wider text-[#E3A364]">
                04. CORPORATE COFFEE PARTNERSHIPS
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#FBF8F3] sm:text-6xl">
                ESC × COMPANY
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#E7DDD0]/90">
                Expanding ESC beyond its café tables by becoming the specialty coffee and deli
                hospitality partner for nearby Bandra &amp; BKC offices, creative agencies, film
                studios, and coworking spaces.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#E7DDD0]/75">
                Every office delivery serves a dual commercial purpose: high-margin weekday B2B
                revenue plus traceable QR discovery that turns office teams into weekend Bandra
                walk-in regulars.
              </p>
            </div>

            <div className="glass-dark mt-8 rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4945A]" />
                <div>
                  <p className="text-sm font-semibold text-[#FAF6F0]">
                    Weekday Utilization Advantage
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E7DDD0]/80">
                    Monetises 8:30 AM – 11:30 AM kitchen and espresso bar capacity before lunch
                    peaks, creating recurring predictable billing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="group relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#FAF6F0]/15 shadow-2xl">
              <EditorialImage
                src={IMAGES.corporate}
                alt="ESC × Company co-branded takeaway coffee cups with QR sleeves and deli sandwiches inside a Mumbai creative agency boardroom"
                aspectClass="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1510]/85 via-[#1F1510]/20 to-transparent"
              />
              <div className="glass-dark absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#D4945A]">
                    B2B-to-B2C Attribution Loop
                  </p>
                  <p className="mt-0.5 text-sm text-[#FAF6F0]">
                    Partner-specific sleeve QR codes measure every office taster who converts in-café.
                  </p>
                </div>
                <QrCode className="h-7 w-7 shrink-0 text-[#D4945A]" />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Visual Journey: PARTNER -> SUPPLY -> DISCOVER -> CONVERT */}
        <div className="glass-dark mt-14 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#FAF6F0]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#D4945A]">
                THE B2B-TO-B2C FLYWHEEL
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#FAF6F0] sm:text-3xl">
                Partner → Supply → Discover → Convert
              </h3>
            </div>
            <p className="text-xs text-[#E7DDD0]/75">
              Select a stage to inspect the operational &amp; tracking mechanism
            </p>
          </div>

          {/* 4-Stage Interactive Flow Bar */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CORPORATE_JOURNEY.map((step, index) => {
              const isActive = index === activeJourneyStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveJourneyStep(index)}
                  className={`group relative flex flex-col rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4945A] ${
                    isActive
                      ? 'border-[#D4945A] bg-[#B8743B]/20'
                      : 'border-[#FAF6F0]/12 bg-[#FAF6F0]/5 hover:border-[#FAF6F0]/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-tabular text-[#D4945A]">{step.step}</span>
                    {index < CORPORATE_JOURNEY.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-[#E7DDD0]/50 lg:block" />
                    )}
                  </div>
                  <p className="mt-2 font-display text-xl font-semibold tracking-wide text-[#FAF6F0]">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E7DDD0]/80">
                    {step.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-6 grid grid-cols-1 gap-6 border-t border-[#FAF6F0]/12 pt-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-wide text-[#D4945A]">
                  Stage {currentStep.step} Execution — {currentStep.title}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#FAF6F0]/95">
                  {currentStep.detail}
                </p>
              </div>
              <div className="lg:col-span-4 lg:border-l lg:border-[#FAF6F0]/12 lg:pl-6">
                <p className="text-xs font-semibold tracking-wide text-[#E7DDD0]/70">
                  Measurement Signal
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#E7DDD0]">
                  {currentStep.attributionNote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 6 Corporate Coffee Offerings Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORPORATE_OFFERINGS.map((offering) => (
            <div
              key={offering.id}
              className="glass-dark flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <p className="font-mono-tabular text-xs font-medium text-[#D4945A]">
                  {offering.index}
                </p>
                <h4 className="mt-2.5 font-display text-2xl font-semibold text-[#FAF6F0]">
                  {offering.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E7DDD0]/85">
                  {offering.summary}
                </p>
              </div>
              <p className="mt-5 border-t border-[#FAF6F0]/10 pt-3.5 text-xs leading-relaxed text-[#D4945A]">
                {offering.commercialHook}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
