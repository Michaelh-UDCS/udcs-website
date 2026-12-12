import React from 'react';
import { ArrowRight } from 'lucide-react';
import { demoContent } from '../content';

export const DemoHero: React.FC = () => {
  const { hero } = demoContent;

  return (
    <section
      id="demo-top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-charcoal-950 pt-28 pb-20 lg:pt-32 lg:pb-20"
    >
      {/* Layered atmospheric & engineering backgrounds */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/demo-hero-vessel.jpg"
          alt=""
          width={1344}
          height={756}
          fetchPriority="high"
          decoding="async"
          className="ud-ken-burns absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <video
          data-ud-video="heroVideo"
          data-src="/assets/hero-blueprint.mp4"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="ud-blueprint-bg absolute inset-0" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/90 to-navy/75"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(20,30,38,0.45),rgba(10,10,10,0.92)_75%)]"
          aria-hidden="true"
        />
        <div className="hero-glow-layer pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 cols: Authority copy + dual CTAs + proof chips */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-block py-1.5 px-5 border border-gold/35 rounded-none bg-navy/40 text-gold-muted text-[10px] sm:text-xs font-bold tracking-[0.26em] uppercase mb-6">
              {hero.eyebrow}
            </span>

            <h1 className="ud-cormorant font-medium text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] leading-[1.06] tracking-tight text-white mb-5">
              <span className="block text-white">{hero.headlineLine1}</span>
              <span className="block text-gold mt-1">{hero.headlineLine2}</span>
            </h1>
            <p className="text-base sm:text-xl lg:text-2xl font-light text-cream/85 mt-0 mb-5 tracking-normal font-sans max-w-2xl mx-auto lg:mx-0">
              {hero.headlineSub}
            </p>

            <p className="text-cream/80 text-sm md:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 font-light leading-relaxed font-sans">
              {hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center lg:justify-start justify-center gap-4 mb-8">
              <a
                href={hero.primaryCta.href}
                className="group relative px-8 py-4 min-h-11 border border-gold bg-gold text-charcoal-950 sm:bg-transparent sm:text-gold font-bold tracking-[0.2em] uppercase text-xs overflow-hidden transition-all duration-500 hover:text-charcoal-950 inline-flex items-center justify-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span className="relative z-10 flex items-center gap-3">
                  {hero.primaryCta.label}
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <div
                  className="absolute inset-0 bg-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out hidden sm:block"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="px-8 py-4 min-h-11 border border-gold/30 bg-navy/30 text-cream font-bold tracking-[0.18em] uppercase text-xs hover:border-gold hover:text-gold transition-colors inline-flex items-center justify-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-gold">
              {hero.proofChips.map((chip) => (
                <span key={chip} className="bg-gold/10 border border-gold/30 px-3 py-1.5">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Live operations dossier */}
          <div className="lg:col-span-5">
            <div className="ud-reticle border border-gold/40 bg-charcoal-950/90 backdrop-blur-md relative">
              {/* Top 2px gold gradient bar */}
              <div className="h-[2px] w-full bg-gradient-to-r from-gold via-gold/50 to-transparent" aria-hidden="true" />

              {/* Carbon-textured dossier header */}
              <div className="ud-carbon-bar px-5 py-3 border-b border-gold/25 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  {hero.dossier.header}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-emerald-400 uppercase shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  LIVE OPS
                </span>
              </div>

              {/* Industrial vessel elevation schematic (visual context only) */}
              <div className="px-5 py-4 bg-charcoal-950/60">
                <svg
                  viewBox="0 0 380 245"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Anonymized vertical process vessel elevation used as shop-operations context"
                >
                  {/* Subtle drafting frame */}
                  <rect
                    x="8"
                    y="8"
                    width="364"
                    height="229"
                    fill="rgba(20, 30, 38, 0.28)"
                    stroke="rgba(197, 165, 114, 0.16)"
                    strokeWidth="1"
                  />

                  {/* Vessel vertical centerline */}
                  <line
                    x1="158"
                    y1="16"
                    x2="158"
                    y2="216"
                    stroke="rgba(197, 165, 114, 0.35)"
                    strokeWidth="1"
                    strokeDasharray="6 4"
                  />

                  {/* Tangent lines */}
                  <line
                    x1="108"
                    y1="66"
                    x2="208"
                    y2="66"
                    stroke="rgba(197, 165, 114, 0.3)"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="108"
                    y1="158"
                    x2="208"
                    y2="158"
                    stroke="rgba(197, 165, 114, 0.3)"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                  />

                  {/* Primary vessel shell & 2:1 elliptical heads */}
                  <path
                    d="M 108 66 C 108 42, 208 42, 208 66 L 208 158 C 208 182, 108 182, 108 158 Z"
                    fill="rgba(20, 30, 38, 0.55)"
                    stroke="#c5a572"
                    strokeWidth="1.6"
                    className="ud-vessel-stroke"
                  />

                  {/* Support skirt & base ring */}
                  <line x1="108" y1="158" x2="108" y2="202" stroke="#c5a572" strokeWidth="1.4" />
                  <line x1="208" y1="158" x2="208" y2="202" stroke="#c5a572" strokeWidth="1.4" />
                  <line x1="96" y1="202" x2="220" y2="202" stroke="#e0e0e0" strokeWidth="1.8" />
                  <line x1="102" y1="196" x2="108" y2="196" stroke="#c5a572" strokeWidth="1.1" />
                  <line x1="208" y1="196" x2="214" y2="196" stroke="#c5a572" strokeWidth="1.1" />

                  {/* Nozzle N1 — Top vapor outlet */}
                  <line x1="152" y1="48" x2="152" y2="27" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="164" y1="48" x2="164" y2="27" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="145" y1="27" x2="171" y2="27" stroke="#c5a572" strokeWidth="2.2" />
                  <text x="176" y="30" fill="#e0e0e0" fontSize="9.5" fontFamily="monospace">
                    N1
                  </text>

                  {/* Nozzle N2 — Upper left feed inlet */}
                  <line x1="108" y1="86" x2="78" y2="86" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="108" y1="98" x2="78" y2="98" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="78" y1="79" x2="78" y2="105" stroke="#c5a572" strokeWidth="2.2" />
                  <text x="56" y="95" fill="#e0e0e0" fontSize="9.5" fontFamily="monospace">
                    N2
                  </text>

                  {/* Nozzle N3 — Mid right inspection / instrument */}
                  <line x1="208" y1="112" x2="238" y2="112" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="208" y1="124" x2="238" y2="124" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="238" y1="105" x2="238" y2="131" stroke="#c5a572" strokeWidth="2.2" />
                  <text x="244" y="121" fill="#e0e0e0" fontSize="9.5" fontFamily="monospace">
                    N3
                  </text>

                  {/* Nozzle N4 — Lower right liquid outlet */}
                  <line x1="208" y1="142" x2="238" y2="142" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="208" y1="152" x2="238" y2="152" stroke="#e0e0e0" strokeWidth="1.2" />
                  <line x1="238" y1="136" x2="238" y2="158" stroke="#c5a572" strokeWidth="2.2" />
                  <text x="244" y="150" fill="#e0e0e0" fontSize="9.5" fontFamily="monospace">
                    N4
                  </text>

                  {/* Shell thickness leader callout */}
                  <polyline
                    points="208,84 246,56 360,56"
                    fill="none"
                    stroke="rgba(197, 165, 114, 0.75)"
                    strokeWidth="1"
                  />
                  <circle cx="208" cy="84" r="2.2" fill="#c5a572" />
                  <text x="250" y="50" fill="#c5a572" fontSize="9.5" fontFamily="monospace" fontWeight="600">
                    0.750&quot; SA-516-70N
                  </text>
                  <text x="250" y="69" fill="rgba(224,224,224,0.68)" fontSize="8.5" fontFamily="monospace">
                    NOM. SHELL THK
                  </text>

                  {/* Inside diameter dimension line */}
                  <line x1="108" y1="206" x2="108" y2="225" stroke="rgba(224,224,224,0.45)" strokeWidth="0.9" />
                  <line x1="208" y1="206" x2="208" y2="225" stroke="rgba(224,224,224,0.45)" strokeWidth="0.9" />
                  <line x1="108" y1="219" x2="208" y2="219" stroke="#c5a572" strokeWidth="1" />
                  <polygon points="108,219 115,216 115,222" fill="#c5a572" />
                  <polygon points="208,219 201,216 201,222" fill="#c5a572" />
                  <rect x="124" y="211" width="68" height="15" fill="#0a0a0a" />
                  <text
                    x="158"
                    y="222"
                    textAnchor="middle"
                    fill="#e0e0e0"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    60.00&quot; I.D.
                  </text>
                </svg>
              </div>

              {/* Vessel tag & specs bar */}
              <div className="px-5 py-3 border-y border-gold/15 bg-navy/30">
                <p className="font-mono text-xs font-semibold tracking-wider text-cream uppercase">
                  {hero.dossier.vesselTag}
                </p>
                <p className="font-mono text-[11px] text-gold/85 mt-0.5">
                  {hero.dossier.vesselSpecs}
                </p>
              </div>

              {/* 3-row telemetry ledger */}
              <div className="divide-y divide-gold/10 px-5 py-2">
                {hero.dossier.telemetry.map((row) => (
                  <div key={row.label} className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-xs font-sans text-cream/70">{row.label}</span>
                    <span
                      className={`font-mono text-xs font-semibold inline-flex items-center gap-2 ${
                        row.highlight ? 'text-emerald-400' : 'text-gold'
                      }`}
                    >
                      {row.highlight && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      )}
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
