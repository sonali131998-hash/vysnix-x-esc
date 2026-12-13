import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { IMAGES, STRATEGY_AUDIT_HIGHLIGHTS } from '../data/proposalData';
import {
  CoffeeBeanSvg,
  EditorialImage,
  FloatingCoffeeCup3D,
  FloatingCroissantSvg,
} from './CoffeeMotionVisuals';

export function HeroSection() {
  const { scrollY } = useScroll();
  const beanY1 = useTransform(scrollY, [0, 600], [0, -55]);
  const beanY2 = useTransform(scrollY, [0, 600], [0, 45]);
  const pastryY = useTransform(scrollY, [0, 600], [0, -35]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#160E0A] text-[#FBF8F3]"
    >
      {/* Subtle warm ambient espresso lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[520px] w-[520px] rounded-full bg-[#C87D3B]/24 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-[420px] w-[420px] rounded-full bg-[#4D5C40]/24 blur-[120px]"
      />

      {/* Floating Parallax Roasted Coffee Beans & Croissant */}
      <motion.div
        style={{ y: beanY1 }}
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-20 z-10 hidden lg:block"
      >
        <div className="animate-bean-orbit opacity-80">
          <CoffeeBeanSvg className="h-9 w-9" />
        </div>
      </motion.div>

      <motion.div
        style={{ y: beanY2 }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[46%] bottom-36 z-10 hidden lg:block"
      >
        <div className="animate-bean-orbit opacity-75" style={{ animationDuration: '30s' }}>
          <CoffeeBeanSvg className="h-7 w-7" />
        </div>
      </motion.div>

      <motion.div
        style={{ y: pastryY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-14 z-20 hidden xl:block"
      >
        <div className="animate-float-gentle opacity-90 drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]">
          <FloatingCroissantSvg className="h-16 w-24" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 lg:pb-16 lg:pt-16">
        {/* 2-Column Balanced Split with items-stretch */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-wide text-[#EFE7DA]/80">
                <span>COFFEE × DELI</span>
                <span aria-hidden="true">·</span>
                <span>MUMBAI · BANDRA</span>
                <span aria-hidden="true">·</span>
                <span>STRATEGIC GROWTH PROPOSAL</span>
              </div>

              <div className="mt-6">
                <p className="font-display text-6xl font-semibold tracking-tight text-[#FBF8F3] sm:text-7xl">
                  ESC.
                </p>
                <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#E3A364]">
                  COFFEE × DELI
                </p>
              </div>

              <h1
                className="mt-7 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#FBF8F3]"
                style={{ textWrap: 'balance' }}
              >
                Digital Growth &amp; Marketing Strategy
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EFE7DA]/95 sm:text-lg">
                Building a café brand beyond its four walls.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EFE7DA]/78">
                A commercial growth blueprint engineered for ESC Mumbai—preserving your menu craft
                and Bandra neighbourhood credibility while closing attribution gaps, unlocking
                B2B office coffee revenue, and building repeatable guest retention.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <motion.a
                href="#opportunity"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="group inline-flex items-center gap-3 rounded-xl bg-[#C87D3B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FBF8F3] shadow-[0_12px_28px_-8px_rgba(200,125,59,0.55)] transition-colors hover:bg-[#D88D4A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F3]"
              >
                <span>EXPLORE THE STRATEGY</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <a
                href="#corporate"
                className="text-sm font-medium text-[#EFE7DA] underline decoration-[#E3A364]/70 underline-offset-4 transition-colors hover:text-[#FBF8F3] hover:decoration-[#E3A364] whitespace-nowrap shrink-0"
              >
                View ESC × Company B2B Plan
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Hero Visual + Floating 3D Cup Overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-h-[360px] lg:col-span-6 lg:min-h-[480px]"
          >
            <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-[#FAF6F0]/15 shadow-2xl">
              <EditorialImage
                src={IMAGES.hero}
                alt="ESC artisanal latte art coffee cup with butter croissant and roasted arabica beans"
                aspectClass="h-full w-full"
                priority
              />
              {/* Measured Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1510]/85 via-[#1F1510]/20 to-transparent"
              />

              {/* Floating 3D Cup + Steam Motion Graphic anchored on bottom-right */}
              <div className="pointer-events-auto absolute bottom-3 right-3 z-20 hidden sm:block">
                <FloatingCoffeeCup3D />
              </div>

              {/* Glossy Glass Caption Card */}
              <div className="glass-dark absolute bottom-5 left-5 right-5 z-10 rounded-xl p-4 sm:right-48">
                <p className="text-xs font-medium tracking-wide text-[#D4945A]">
                  Bandra Café Ecosystem · Proposal Scope
                </p>
                <p className="mt-1 text-sm font-medium text-[#FAF6F0]">
                  Four growth pillars uniting hyper-local walk-ins, corporate B2B accounts, festive drops, and traceable POS retention.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proposal Audit Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STRATEGY_AUDIT_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 + idx * 0.08 }}
              className="glass-dark rounded-xl p-5"
            >
              <p className="text-xs font-semibold tracking-wide text-[#D4945A]">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#E7DDD0]/90">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
