import React from 'react';
import { Section } from '../../components/ui/Section';
import { demoContent } from '../content';
import { EstimatingPreview } from './previews/EstimatingPreview';
import { ProcurementPreview } from './previews/ProcurementPreview';
import { ErpPreview } from './previews/ErpPreview';

export const WorkflowSuite: React.FC = () => {
  const { workflowSuite } = demoContent;

  const panels: Record<(typeof workflowSuite.modules)[number]['id'], React.ReactNode> = {
    estimating: <EstimatingPreview />,
    erp: <ErpPreview />,
    procurement: <ProcurementPreview />,
  };

  return (
    <Section id="industrial" background="dark" className="overflow-hidden border-t border-gold/20">
      {/* Layered photographic + optional video + obsidian gradient backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/demo-workflow-factory.jpg"
          alt=""
          width={1344}
          height={756}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <video
          data-ud-video="workflowVideo"
          data-src="/assets/workflow-factory.mp4"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0a0a0a 0%, rgba(10,10,10,0.72) 22%, rgba(10,10,10,0.78) 80%, #0a0a0a 100%)',
          }}
        />
      </div>

      <div className="reveal-on-scroll relative z-10 max-w-6xl mx-auto">
        <div className="max-w-3xl mb-10 lg:mb-12">
          <p className="inline-block rounded-none border border-gold/40 bg-navy/40 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-gold uppercase mb-4">
            {workflowSuite.badge}
          </p>
          <h2
            id="ud-workflow-heading"
            className="font-display text-3xl md:text-5xl font-bold text-cream mb-4 leading-tight"
          >
            {workflowSuite.title}
          </h2>
          <p className="text-sm sm:text-base text-steel-300 leading-relaxed">
            {workflowSuite.subtitle}
          </p>
        </div>

        {workflowSuite.erpBasics && (
          <div className="mb-10 lg:mb-12 border border-gold/25 bg-navy/25 p-5 sm:p-7">
            <p className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase mb-2">
              {workflowSuite.erpBasics.eyebrow}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-2">
              {workflowSuite.erpBasics.heading}
            </h3>
            <p className="text-sm text-cream/75 font-light leading-relaxed mb-6 max-w-3xl">
              {workflowSuite.erpBasics.blurb}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {workflowSuite.erpBasics.items.map((item) => (
                <li
                  key={item.title}
                  className="border border-gold/15 bg-charcoal-950/50 p-4"
                >
                  <p className="font-display text-lg font-bold text-cream mb-1.5">
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-8 items-start">
          {/* Left column: 3 owner-facing wins */}
          <div
            role="tablist"
            aria-label="Shop workflow examples"
            className="ud-tablist-scroll flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0 snap-x lg:snap-none"
          >
            {workflowSuite.modules.map((mod, idx) => {
              const isFirst = idx === 0;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  id={`ud-tab-${mod.id}`}
                  aria-controls={`ud-panel-${mod.id}`}
                  aria-selected={isFirst ? 'true' : 'false'}
                  tabIndex={isFirst ? 0 : -1}
                  data-ud-tab={mod.id}
                  className="ud-module-tab rounded-none min-h-[44px] shrink-0 w-[265px] sm:w-[300px] lg:w-full snap-start p-4 sm:p-5 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-xs tracking-[0.2em] text-gold">
                      {mod.index}
                    </span>
                    <span className="h-1.5 w-1.5 bg-gold/75" aria-hidden="true" />
                  </div>
                  <span className="font-display text-lg sm:text-xl font-bold text-cream mb-1.5 block">
                    {mod.title}
                  </span>
                  <p className="text-xs sm:text-sm text-steel-400 leading-relaxed line-clamp-3 lg:line-clamp-none">
                    {mod.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right column: Protocol Zero reticle console */}
          <div className="ud-reticle rounded-none border border-gold/35 bg-[#070a0d]/95 relative min-w-0 w-full">
            <div
              className="h-[2px] w-full bg-gradient-to-r from-gold via-gold/60 to-transparent"
              aria-hidden="true"
            />
            <div className="ud-carbon-bar flex items-center justify-between gap-3 border-b border-gold/25 px-4 py-2.5">
              <span className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                {workflowSuite.consoleLabel}
              </span>
              <span className="h-1.5 w-1.5 bg-gold/80 shrink-0" aria-hidden="true" />
            </div>

            <div className="ud-stage-grid min-w-0 w-full" data-ud-stage="">
              {workflowSuite.modules.map((mod, idx) => {
                const isFirst = idx === 0;
                const inertProps = isFirst
                  ? {}
                  : ({ inert: true } as React.HTMLAttributes<HTMLDivElement>);

                return (
                  <div
                    key={mod.id}
                    role="tabpanel"
                    id={`ud-panel-${mod.id}`}
                    aria-labelledby={`ud-tab-${mod.id}`}
                    data-ud-panel={mod.id}
                    data-active={isFirst ? 'true' : 'false'}
                    className="ud-stage-panel min-w-0 w-full"
                    {...inertProps}
                  >
                    {panels[mod.id]}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
