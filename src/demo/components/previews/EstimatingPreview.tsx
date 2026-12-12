import React from 'react';
import { demoContent } from '../../content';

export const EstimatingPreview: React.FC = () => {
  const p = demoContent.workflowSuite.estimatingPreview;

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6 min-w-0 rounded-none">
      <div>
        {/* Panel Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gold/20">
          <p className="font-mono text-xs sm:text-sm text-cream break-words">
            {p.headerTitle}
          </p>
          <span className="inline-flex items-center rounded-none border border-gold/40 bg-gold/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
            {p.headerBadge}
          </span>
        </div>

        {/* Sub-bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-steel-400">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            <span className="font-mono text-cream/90 break-all">{p.sourceLabel}</span>
            <span aria-hidden="true" className="text-gold/60">•</span>
            <span className="font-mono">{p.extractedLabel}</span>
          </div>
          <span className="inline-flex items-center rounded-none border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
            {p.statusPill}
          </span>
        </div>

        {/* Interactive BOM Table */}
        <div className="mt-4 overflow-hidden rounded-none border border-gold/25 bg-charcoal-950/85">
          <table className="ud-bom-table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gold/20 bg-navy/35 text-[10px] font-mono uppercase tracking-[0.16em] text-steel-400">
                <th scope="col" className="px-3 py-2.5">Item</th>
                <th scope="col" className="px-3 py-2.5">Material</th>
                <th scope="col" className="px-3 py-2.5">Size</th>
                <th scope="col" className="px-3 py-2.5">Qty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/10 text-xs sm:text-[13px]">
              {p.rows.map((row) => (
                <tr
                  key={row.item}
                  className="transition-colors hover:bg-navy/25"
                >
                  <td data-col="item" className="px-3 py-2.5 font-display text-sm sm:text-base font-bold text-cream">
                    {row.item}
                  </td>
                  <td data-col="spec" className="px-3 py-2.5 font-mono text-gold break-words">
                    {row.spec}
                  </td>
                  <td data-col="dims" className="px-3 py-2.5 font-mono text-cream/85 break-words">
                    {row.dimensions}
                  </td>
                  <td data-col="qty" className="px-3 py-2.5 font-mono text-cream whitespace-nowrap">
                    {row.qty}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Action Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gold/20">
        <div className="flex items-baseline gap-2 text-xs sm:text-sm">
          <span className="text-steel-400 uppercase tracking-[0.12em] font-mono text-[11px]">
            {p.weightLabel}
          </span>
          <span className="font-mono text-cream">{p.weightValue}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            data-ud-bid-btn=""
            data-state="idle"
            data-label-idle={p.actionDefault}
            data-label-compiling={p.actionCompiling}
            data-label-ready={p.actionReady}
            className="inline-flex min-h-[44px] items-center justify-center rounded-none bg-gold border border-gold text-charcoal-950 font-bold uppercase tracking-[0.18em] text-[11px] hover:bg-cream px-5 py-2 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed"
          >
            {p.actionDefault}
          </button>
          <span className="sr-only" aria-live="polite" data-ud-bid-status="">
            Idle
          </span>
        </div>
      </div>
    </div>
  );
};
