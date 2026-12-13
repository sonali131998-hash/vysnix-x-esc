import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { FloatingCoffeeCup3D } from './CoffeeMotionVisuals';

interface ClosingSectionProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function ClosingSection({
  isModalOpen,
  onOpenModal,
  onCloseModal,
}: ClosingSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [priority, setPriority] = useState('Full 90-Day Growth Retainer');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormError('');
    onCloseModal();
  };

  return (
    <>
      {/* SECTION 10: CLOSING SECTION */}
      <section
        id="closing"
        className="relative overflow-hidden bg-[#160E0A] py-24 text-[#FBF8F3] sm:py-32"
      >
        {/* Warm radial highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#C87D3B]/22 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
          <div className="mx-auto mb-6 flex justify-center">
            <FloatingCoffeeCup3D />
          </div>

          <p className="font-mono-tabular text-xs font-medium tracking-[0.2em] text-[#E3A364]">
            10. STRATEGIC POSITIONING · DIGITAL GROWTH &amp; MARKETING STRATEGIST
          </p>

          <h2
            className="mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FBF8F3] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            BEYOND COFFEE.
            <br />
            BEYOND THE ORDINARY.
          </h2>

          <blockquote className="glass-dark mx-auto mt-10 max-w-3xl rounded-2xl p-7 sm:p-10">
            <p className="font-display text-xl italic leading-relaxed text-[#FBF8F3] sm:text-2xl">
              “My vision is to build ESC into more than a café. I want to develop a measurable
              growth ecosystem through customer acquisition, strategic partnerships, experiential
              marketing, corporate revenue opportunities and customer retention.”
            </p>
            <footer className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-wider text-[#E3A364]">
              <span>DIGITAL GROWTH &amp; MARKETING STRATEGIST</span>
              <span aria-hidden="true">·</span>
              <span>PROPOSED FOR ESC. COFFEE × DELI, MUMBAI</span>
            </footer>
          </blockquote>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              type="button"
              onClick={onOpenModal}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="group inline-flex items-center gap-3 rounded-xl bg-[#C87D3B] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#FBF8F3] shadow-[0_14px_30px_-8px_rgba(200,125,59,0.55)] transition-colors hover:bg-[#D88D4A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F3]"
            >
              <span>LET’S BUILD THE NEXT CHAPTER OF ESC.</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#FAF6F0]/10 bg-[#170F0B] py-10 text-[#E7DDD0]/75">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-xl font-semibold text-[#FAF6F0]">ESC.</p>
            <p className="mt-1 text-xs">
              Coffee × Deli · Bandra, Mumbai · Digital Growth &amp; Marketing Proposal
            </p>
          </div>

          <nav
            aria-label="Footer Section Links"
            className="flex flex-wrap items-center gap-6 text-xs font-medium"
          >
            <a href="#opportunity" className="hover:text-[#FAF6F0]">
              Opportunity
            </a>
            <a href="#growth-engine" className="hover:text-[#FAF6F0]">
              Growth Engine
            </a>
            <a href="#corporate" className="hover:text-[#FAF6F0]">
              ESC × Company
            </a>
            <a href="#christmas" className="hover:text-[#FAF6F0]">
              Christmas 2026
            </a>
            <a href="#paid-media" className="hover:text-[#FAF6F0]">
              Media Budget
            </a>
            <a href="#measurement" className="hover:text-[#FAF6F0]">
              KPIs
            </a>
          </nav>
        </div>
      </footer>

      {/* Strategy Walkthrough & Kickoff Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#140D0A]/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kickoff-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-lg rounded-2xl border border-[#B8743B]/25 bg-[#FAF6F0] p-6 text-[#1F1510] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close strategy discussion modal"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#4B392E] hover:bg-[#E7DDD0]/60 focus-visible:outline-2 focus-visible:outline-[#B8743B]"
              >
                <X className="h-5 w-5" />
              </button>

              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate>
                  <p className="font-mono-tabular text-xs font-medium text-[#B8743B]">
                    ESC. MUMBAI · STRATEGY WALKTHROUGH
                  </p>
                  <h3
                    id="kickoff-modal-title"
                    className="mt-2 font-display text-3xl font-semibold text-[#1F1510]"
                  >
                    Schedule Growth Strategy Review
                  </h3>
                  <p className="mt-2 text-sm text-[#5C4C42]">
                    Confirm your preferred starting priority so we can walk through the 30-day
                    launch checklist and POS/QR attribution setup with ESC leadership.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="esc-contact-name"
                        className="block text-xs font-semibold text-[#221712]"
                      >
                        Your Name
                      </label>
                      <input
                        id="esc-contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className="mt-1.5 w-full rounded-xl border border-[#1F1510]/15 bg-white px-4 py-2.5 text-sm text-[#1F1510] placeholder:text-[#9A8B80] focus:border-[#B8743B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="esc-contact-email"
                        className="block text-xs font-semibold text-[#221712]"
                      >
                        Work Email
                      </label>
                      <input
                        id="esc-contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@esccoffee.in"
                        className="mt-1.5 w-full rounded-xl border border-[#1F1510]/15 bg-white px-4 py-2.5 text-sm text-[#1F1510] placeholder:text-[#9A8B80] focus:border-[#B8743B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="esc-priority"
                        className="block text-xs font-semibold text-[#221712]"
                      >
                        Immediate Focus Track
                      </label>
                      <select
                        id="esc-priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1510]/15 bg-white px-4 py-2.5 text-sm text-[#1F1510] focus:border-[#B8743B] focus:outline-none"
                      >
                        <option>Full 90-Day Growth Retainer</option>
                        <option>The ESC Christmas Escape (Dec 15–25)</option>
                        <option>ESC × Company Corporate Partnerships</option>
                        <option>Paid Media &amp; Local Search Audit</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="esc-notes"
                        className="block text-xs font-semibold text-[#221712]"
                      >
                        Questions or Priorities for the Meeting (Optional)
                      </label>
                      <textarea
                        id="esc-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred dates or store operational notes..."
                        className="mt-1.5 w-full rounded-xl border border-[#1F1510]/15 bg-white px-4 py-2.5 text-sm text-[#1F1510] placeholder:text-[#9A8B80] focus:border-[#B8743B] focus:outline-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p className="mt-3 text-xs font-medium text-[#9B2C2C]" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="rounded-xl px-4 py-2.5 text-xs font-semibold text-[#5C4C42] hover:bg-[#E7DDD0]/60"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#1F1510] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A271E]"
                    >
                      Confirm Review Request
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#556149]" />
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#1F1510]">
                    Strategy Brief Logged
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B392E]">
                    Thank you, <span className="font-semibold text-[#1F1510]">{name}</span>. Your
                    focus track (<span className="font-semibold">{priority}</span>) is ready for our
                    ESC Mumbai walkthrough.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-6 rounded-xl bg-[#1F1510] px-6 py-2.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#3A271E]"
                  >
                    Return to Proposal
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
