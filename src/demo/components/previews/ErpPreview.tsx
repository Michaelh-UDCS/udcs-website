import React from 'react';
import { Truck } from 'lucide-react';
import { demoContent } from '../../content';

export const ErpPreview: React.FC = () => {
  const p = demoContent.workflowSuite.erpPreview;

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6 min-w-0 rounded-none">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gold/20">
          <p className="font-mono text-xs sm:text-sm text-cream break-words">
            {p.headerTitle}
          </p>
          <span className="inline-flex items-center rounded-none border border-gold/40 bg-gold/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
            {p.headerBadge}
          </span>
        </div>

        <p className="mt-2 text-[11px] text-steel-400 leading-relaxed">{p.boardNote}</p>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {p.kpis.map((kpi) => {
            const valueColor =
              kpi.tone === 'ok'
                ? 'text-emerald-400'
                : kpi.tone === 'gold'
                  ? 'text-gold'
                  : 'text-cream';

            return (
              <div
                key={kpi.label}
                className="rounded-none border border-gold/20 bg-navy/25 p-3 min-w-0"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel-400 mb-1">
                  {kpi.label}
                </p>
                <p className={`font-mono text-xs sm:text-sm break-words ${valueColor}`}>
                  {kpi.value}
                </p>
                {typeof kpi.progressPercent === 'number' && (
                  <div className="mt-2 flex items-center gap-2">
                    <div
                      className="h-1.5 flex-1 overflow-hidden rounded-none bg-charcoal-950 border border-gold/20"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={kpi.progressPercent}
                      aria-label={kpi.label}
                    >
                      <div
                        className="h-full rounded-none bg-gold"
                        style={{ width: `${kpi.progressPercent}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-gold">
                      {kpi.progressPercent}%
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Anonymized skid / schedule board */}
        <div className="mt-4 overflow-x-auto rounded-none border border-gold/25">
          <table className="w-full min-w-[360px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gold/20 bg-navy/40 text-[10px] font-mono uppercase tracking-[0.14em] text-steel-400">
                <th scope="col" className="px-2.5 py-2">Skid</th>
                <th scope="col" className="px-2.5 py-2">Pri</th>
                <th scope="col" className="px-2.5 py-2">Due</th>
                <th scope="col" className="px-2.5 py-2">Load</th>
                <th scope="col" className="px-2.5 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/10 text-[11px] sm:text-xs">
              {p.scheduleRows.map((row) => (
                <tr
                  key={row.skid}
                  className={
                    row.status === 'Loading'
                      ? 'bg-gold/10'
                      : 'bg-charcoal-950/60'
                  }
                >
                  <td className="px-2.5 py-1.5 font-mono text-gold whitespace-nowrap">
                    {row.skid}
                  </td>
                  <td className="px-2.5 py-1.5 font-mono text-cream/80 whitespace-nowrap">
                    {row.priority}
                  </td>
                  <td className="px-2.5 py-1.5 font-mono text-cream whitespace-nowrap">
                    {row.due}
                  </td>
                  <td className="px-2.5 py-1.5 font-mono text-cream/85 whitespace-nowrap">
                    {row.load}
                  </td>
                  <td className="px-2.5 py-1.5 font-mono text-cream whitespace-nowrap">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Compact packing-list ticket for the active skid */}
        <div className="mt-4 rounded-none border border-gold/30 bg-charcoal-950/80 p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gold/20">
            <div className="flex items-center gap-2 min-w-0">
              <Truck className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs text-cream break-words">
                {p.ticketTitle}
              </span>
            </div>
            <span className="inline-flex items-center rounded-none border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
              {p.ticketBadge}
            </span>
          </div>

          <p className="mt-2 font-mono text-[11px] text-cream/80">{p.ticketMeta}</p>
          <p className="mt-1 text-xs text-steel-400">
            Route: <span className="font-mono text-cream">{p.ticketRoute}</span>
          </p>

          <ul className="mt-2.5 space-y-1 text-[11px] font-mono text-cream/90">
            {p.ticketLines.map((line) => (
              <li
                key={line.mark}
                className="rounded-none border border-gold/15 bg-navy/20 px-2.5 py-1.5 break-words"
              >
                <span className="text-gold">{line.mark}</span>
                <span className="text-steel-400"> · </span>
                {line.qty}× {line.description}
              </li>
            ))}
          </ul>

          <p className="mt-2 font-mono text-[11px] text-gold/90">{p.ticketTotal}</p>
          <p className="mt-1 text-[11px] text-steel-400 leading-relaxed">{p.ticketNote}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-gold/20">
        <button
          type="button"
          data-ud-dispatch-btn=""
          data-state="idle"
          data-label-idle={p.actionDefault}
          data-label-dispatching={p.actionDispatching}
          data-label-ready={p.actionReady}
          className="inline-flex min-h-[44px] items-center justify-center rounded-none bg-gold border border-gold text-charcoal-950 font-bold uppercase tracking-[0.18em] text-[11px] hover:bg-cream px-5 py-2 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed"
        >
          {p.actionDefault}
        </button>
        <span className="sr-only" aria-live="polite" data-ud-dispatch-status="">
          Idle
        </span>
      </div>
    </div>
  );
};
