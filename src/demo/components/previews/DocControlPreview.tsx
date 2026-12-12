import React from 'react';
import { demoContent } from '../../content';

export const DocControlPreview: React.FC = () => {
  const p = demoContent.workflowSuite.docControlPreview;

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6 min-w-0 rounded-none">
      <div>
        {/* Panel Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gold/20">
          <p className="font-display text-base sm:text-lg font-bold text-cream">
            {p.headerTitle}
          </p>
          <span className="inline-flex items-center rounded-none border border-gold/40 bg-gold/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
            {p.headerBadge}
          </span>
        </div>

        {/* Top Block — Drawing & QC Status */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {p.statusItems.map((item) => (
            <div
              key={item.label}
              className="rounded-none border border-gold/20 bg-navy/25 p-3 min-w-0"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel-400">
                {item.label}
              </p>
              <p
                className={`mt-1 font-mono text-xs sm:text-sm break-words ${
                  item.verified ? 'text-emerald-400' : 'text-cream'
                }`}
              >
                {item.status}
              </p>
              {item.archivedNote && (
                <p className="mt-0.5 font-mono text-[11px] text-steel-400/70 line-through">
                  {item.archivedNote}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Block — Automated 3-Way Accounting Match */}
        <div className="mt-4 rounded-none border border-gold/25 bg-charcoal-950/80 p-4">
          <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-steel-400 mb-3">
            {p.flowTitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            {p.flowNodes.map((node, idx) => (
              <React.Fragment key={node.title}>
                <div className="flex-1 rounded-none border border-gold/20 bg-navy/25 px-3 py-2.5 text-center min-w-0">
                  <p className="font-mono text-xs text-cream break-words">
                    {node.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-gold break-words">
                    {node.meta}
                  </p>
                </div>

                {idx < p.flowNodes.length - 1 && (
                  <div className="flex items-center justify-center shrink-0" aria-hidden="true">
                    {/* Horizontal arrow on sm+ */}
                    <svg className="hidden sm:block h-4 w-7" viewBox="0 0 28 16" fill="none">
                      <line
                        x1="2"
                        y1="8"
                        x2="22"
                        y2="8"
                        stroke="#c5a572"
                        strokeWidth="1.6"
                        className="ud-flow-arrow"
                      />
                      <path
                        d="M19 4L24 8L19 12"
                        stroke="#c5a572"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {/* Vertical arrow on < sm */}
                    <svg className="block sm:hidden h-5 w-4" viewBox="0 0 16 20" fill="none">
                      <line
                        x1="8"
                        y1="1"
                        x2="8"
                        y2="15"
                        stroke="#c5a572"
                        strokeWidth="1.6"
                        className="ud-flow-arrow"
                      />
                      <path
                        d="M4 12L8 17L12 12"
                        stroke="#c5a572"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Status Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-gold/20">
        <span className="inline-flex items-center rounded-none border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
          {p.statusBadge}
        </span>
        <span className="font-mono text-xs text-steel-400">{p.statusMeta}</span>
      </div>
    </div>
  );
};
