import React from 'react';

/**
 * Client-site footer credit (udcs-global-skills §3E).
 * Use on NEW client builds / redesigns only — not for drive-by retrofits.
 * Never include 327 Redwood or residential NAP. Never put UDCS in client schema.
 */
export const UDCS_CREDIT_HREF = 'https://universal-dynamic.com';
export const UDCS_CREDIT_LABEL = 'Website by Universal Dynamic';

const creditLinkClassName =
  'inline-flex items-center min-h-11 px-2 text-[11px] font-normal tracking-normal text-cream/60 hover:text-cream/80 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold';

export type UdcsCreditProps = {
  /** Optional wrapper className for the surrounding paragraph. */
  className?: string;
  /** Override link class when the host site uses different tokens. */
  linkClassName?: string;
};

export const UdcsCredit: React.FC<UdcsCreditProps> = ({
  className = 'text-[11px] font-normal tracking-normal text-cream/60 leading-snug',
  linkClassName = creditLinkClassName,
}) => {
  return (
    <p className={className}>
      Website by{' '}
      <a
        href={UDCS_CREDIT_HREF}
        rel="noopener nofollow"
        className={linkClassName}
      >
        Universal Dynamic
      </a>
    </p>
  );
};
