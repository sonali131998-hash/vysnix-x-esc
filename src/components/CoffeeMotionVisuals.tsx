import { useState } from 'react';
import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#2A1D16] ${aspectClass} ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2B1D16] via-[#3A271E] to-[#1F1510] p-6 text-center text-[#FAF6F0]">
          <Coffee className="h-8 w-8 text-[#D4945A]" strokeWidth={1.5} />
          <p className="font-display text-lg tracking-wide text-[#FAF6F0]">{alt}</p>
        </div>
      )}
    </div>
  );
}

/**
 * Floating 3D-perspective espresso cup with rising steam wisps
 * Pure CSS + Motion GPU-composited animations
 */
export function FloatingCoffeeCup3D({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`perspective-1000 select-none ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        whileHover={{ rotateX: 8, rotateY: -10, scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        className="animate-float-gentle relative flex flex-col items-center preserve-3d"
      >
        {/* Rising Steam Layer */}
        <div className="pointer-events-none relative -mb-3 flex h-16 w-28 items-end justify-center gap-3">
          <svg
            viewBox="0 0 24 64"
            className="animate-steam-1 h-14 w-5 text-[#FAF6F0]/65"
            fill="none"
          >
            <path
              d="M12 60C6 48 18 36 10 22C5 13 13 6 12 2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 24 64"
            className="animate-steam-2 h-16 w-6 text-[#D4945A]/75"
            fill="none"
          >
            <path
              d="M12 60C18 46 6 34 14 20C19 11 11 5 12 2"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 24 64"
            className="animate-steam-3 h-12 w-5 text-[#FAF6F0]/55"
            fill="none"
          >
            <path
              d="M12 58C7 45 16 34 11 20C8 12 13 6 12 2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 3D Ceramic Cup + Crema Surface */}
        <svg
          viewBox="0 0 180 140"
          className="h-28 w-36 drop-shadow-[0_22px_26px_rgba(0,0,0,0.45)] sm:h-32 sm:w-44"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cupBodyGrad" x1="25" y1="30" x2="135" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5EFE6" />
              <stop offset="55%" stopColor="#E4D7C5" />
              <stop offset="100%" stopColor="#B8A48E" />
            </linearGradient>
            <radialGradient id="espressoCrema" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#D4945A" />
              <stop offset="55%" stopColor="#8E5327" />
              <stop offset="100%" stopColor="#3B2114" />
            </radialGradient>
            <linearGradient id="saucerGrad" x1="20" y1="108" x2="160" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D7C7B2" />
              <stop offset="50%" stopColor="#F5EFE6" />
              <stop offset="100%" stopColor="#9B8670" />
            </linearGradient>
          </defs>

          {/* Saucer */}
          <ellipse cx="86" cy="116" rx="68" ry="15" fill="url(#saucerGrad)" />
          <ellipse cx="86" cy="113" rx="52" ry="9" fill="#C4B19B" opacity="0.5" />

          {/* Cup Handle */}
          <path
            d="M128 50C147 50 153 68 144 82C137 92 124 91 120 88"
            stroke="#E4D7C5"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Cup Body */}
          <path
            d="M36 42H134L126 92C123 106 108 114 85 114C62 114 47 106 44 92L36 42Z"
            fill="url(#cupBodyGrad)"
          />

          {/* Cup Rim & Crema */}
          <ellipse cx="85" cy="42" rx="49" ry="13" fill="#FAF6F0" />
          <ellipse cx="85" cy="42" rx="44" ry="10.5" fill="url(#espressoCrema)" />

          {/* Delicate Rosetta Latte Art */}
          <path
            d="M85 48C78 46 76 41 85 37C94 41 92 46 85 48Z"
            fill="#FAF6F0"
            opacity="0.88"
          />
          <path
            d="M85 45C71 44 68 38 78 35M85 45C99 44 102 38 92 35"
            stroke="#FAF6F0"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.75"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/**
 * Single artisanal roasted coffee bean SVG
 */
export function CoffeeBeanSvg({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="beanShade" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#7C4D30" />
          <stop offset="55%" stopColor="#452717" />
          <stop offset="100%" stopColor="#231209" />
        </radialGradient>
      </defs>
      <ellipse
        cx="24"
        cy="24"
        rx="14"
        ry="19"
        transform="rotate(-24 24 24)"
        fill="url(#beanShade)"
        stroke="#B8743B"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M17 11C24 18 22 25 27 33C29 36 31 37 31 37"
        stroke="#1B0E07"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Floating artisanal butter croissant vector graphic
 */
export function FloatingCroissantSvg({ className = 'h-16 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 74" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="croissantGold" x1="15" y1="10" x2="105" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6AE67" />
          <stop offset="55%" stopColor="#C47E3A" />
          <stop offset="100%" stopColor="#7F4619" />
        </linearGradient>
      </defs>
      <path
        d="M18 48C10 38 18 22 36 17C48 13 72 13 84 17C102 22 110 38 102 48C94 56 80 54 74 47C66 51 54 51 46 47C40 54 26 56 18 48Z"
        fill="url(#croissantGold)"
      />
      <path
        d="M42 16C45 27 45 38 43 47M60 14C60 26 60 39 60 50M78 16C75 27 75 38 77 47"
        stroke="#5E310E"
        strokeOpacity="0.45"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M48 22C54 20 66 20 72 22"
        stroke="#FBE4BD"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Scroll-activated animated coffee pour & crema ripple transition between major bands
 */
export function CoffeePourDivider({
  dark = false,
  label,
}: {
  dark?: boolean;
  label?: string;
}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center py-6 ${
        dark ? 'bg-[#160E0A]' : 'bg-[#FBF8F3]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-6 px-6">
        <div
          className={`h-px flex-1 ${
            dark ? 'bg-[#FBF8F3]/14' : 'bg-[#160E0A]/12'
          }`}
        />
        <div className="relative flex flex-col items-center">
          <svg
            viewBox="0 0 80 48"
            className="h-10 w-16"
            fill="none"
            aria-hidden="true"
          >
            {/* Pouring espresso stream */}
            <motion.path
              d="M40 2C40 12 40 20 40 31"
              stroke="#C87D3B"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Crema splash / ripple */}
            <motion.ellipse
              cx="40"
              cy="35"
              rx="18"
              ry="5"
              stroke="#E3A364"
              strokeWidth="1.5"
              initial={{ scale: 0.3, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.85 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
            <circle cx="40" cy="35" r="4" fill="#C87D3B" />
          </svg>
          {label && (
            <span
              className={`mt-1 text-xs tracking-wide ${
                dark ? 'text-[#EFE7DA]/75' : 'text-[#5F4E44]'
              }`}
            >
              {label}
            </span>
          )}
        </div>
        <div
          className={`h-px flex-1 ${
            dark ? 'bg-[#FBF8F3]/14' : 'bg-[#160E0A]/12'
          }`}
        />
      </div>
    </div>
  );
}
