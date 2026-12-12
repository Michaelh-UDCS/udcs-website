import React from 'react';
import { FileText, CircleDollarSign, Send, Database } from 'lucide-react';
import { demoContent, type ProcurementEvent } from '../../content';

const eventIcons: Record<ProcurementEvent['icon'], React.ReactNode> = {
  ingest: <FileText className="h-4 w-4 text-gold" aria-hidden="true" />,
  quote: <CircleDollarSign className="h-4 w-4 text-gold" aria-hidden="true" />,
  po: <Send className="h-4 w-4 text-gold" aria-hidden="true" />,
  erp: <Database className="h-4 w-4 text-gold" aria-hidden="true" />,
};

export const ProcurementPreview: React.FC = () => {
  const p = demoContent.workflowSuite.procurementPreview;

  return (
    <div className="ud-proc-panel is-playing flex h-full flex-col justify-between p-4 sm:p-6 min-w-0 rounded-none">
      <div>
        {/* Panel Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gold/20">
          <p className="font-display text-base sm:text-lg font-bold text-cream">
            {p.headerTitle}
          </p>
          <span className="inline-flex items-center gap-2 rounded-none border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            {p.liveLabel}
          </span>
        </div>

        {/* Live Execution Timeline */}
        <ol className="mt-4 space-y-2.5 list-none p-0 m-0">
          {p.events.map((ev, idx) => (
            <li
              key={ev.time}
              className="ud-proc-card rounded-none border border-gold/15 bg-navy/20 p-3.5"
              style={{ '--ud-step-delay': `${idx * 120}ms` } as React.CSSProperties}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-gold/30 bg-charcoal-950/90">
                  {eventIcons[ev.icon]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="font-mono text-[11px] text-gold">
                        {ev.time}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-cream">
                        {ev.title}
                      </span>
                    </div>
                    {ev.pill && (
                      <span className="inline-flex items-center rounded-none border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
                        {ev.pill}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-steel-300 leading-relaxed break-words">
                    {ev.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Footer Metric */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-gold/20 text-xs sm:text-sm">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel-400">
          {p.footerLabel}
        </span>
        <span className="font-mono text-gold">{p.footerValue}</span>
      </div>
    </div>
  );
};
