import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, CreditCard, MapPin, ArrowRight } from 'lucide-react';
import { Section } from '../../components/ui/Section';
import { Card } from '../../components/ui/Card';
import { demoContent } from '../content';

const stripIcons = [
  <Globe key="globe" className="w-5 h-5 text-gold" strokeWidth={1.75} aria-hidden="true" />,
  <CreditCard key="commerce" className="w-5 h-5 text-gold" strokeWidth={1.75} aria-hidden="true" />,
  <MapPin key="local" className="w-5 h-5 text-gold" strokeWidth={1.75} aria-hidden="true" />,
];

export const SmallBusinessStrip: React.FC = () => {
  const { smallBusiness } = demoContent;

  return (
    <Section id="small-business" background="dark">
      <div className="reveal-on-scroll max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-block py-1 px-4 border border-gold/30 bg-navy/30 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 font-sans">
            {smallBusiness.badge}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4 leading-tight">
            {smallBusiness.heading}
          </h2>
          <p className="text-cream/75 text-sm md:text-lg font-light leading-relaxed font-sans">
            {smallBusiness.subhead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {smallBusiness.cards.map((card, idx) => (
            <Card
              key={card.title}
              className="border-gold/25 bg-navy/25 h-full"
            >
              <div className="flex flex-col h-full">
                <div className="w-10 h-10 border border-gold/30 bg-charcoal-950/70 flex items-center justify-center mb-5">
                  {stripIcons[idx]}
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-cream mb-3 leading-snug">
                  {card.title}
                </h3>
                <p className="text-cream/75 text-sm font-light leading-relaxed font-sans">
                  {card.body}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-4 border-t border-gold/15 text-xs font-bold uppercase tracking-[0.16em] font-sans">
          <Link
            to="/services/lake-jackson-tx"
            className="inline-flex items-center gap-2 min-h-11 text-gold hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span>Lake Jackson 77566 &amp; Brazoria County</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <span className="hidden sm:inline text-gold/30" aria-hidden="true">
            •
          </span>
          <Link
            to="/guides/google-workspace-for-startups"
            className="inline-flex items-center gap-2 min-h-11 text-gold hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span>Google Workspace Setup Guide</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
};
