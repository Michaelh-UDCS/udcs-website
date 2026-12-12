import React from 'react';
import { ArrowRight } from 'lucide-react';
import { demoContent } from '../content';
import { Card } from '../../components/ui/Card';
import { Section } from '../../components/ui/Section';

export const PathSplit: React.FC = () => {
  const { paths } = demoContent;

  return (
    <Section background="darker">
      <div className="reveal-on-scroll max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
          <span className="inline-block py-1 px-4 border border-gold/30 bg-navy/30 text-gold text-[10px] sm:text-xs font-bold tracking-[0.26em] uppercase mb-4">
            {paths.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium text-cream mb-4">
            {paths.heading}
          </h2>
          <p className="text-cream/75 text-sm sm:text-base md:text-lg font-light leading-relaxed font-sans">
            {paths.subhead}
          </p>
        </div>

        {/* 2-Column Track Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {paths.cards.map((card, index) => {
            const cardTone = card.featured
              ? 'border-gold/40 bg-navy/35'
              : 'border-gold/25 bg-navy/20';

            return (
              <Card key={card.id} className={cardTone} delay={index * 0.08}>
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-bold mb-3">
                      {card.trackLabel}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-cream mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm md:text-base text-cream/75 font-light leading-relaxed mb-6 font-sans">
                      {card.subtitle}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="sol-check text-sm md:text-base text-cream/90 font-sans leading-relaxed"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <a
                      href={card.linkHref}
                      className="min-h-11 inline-flex items-center gap-2 border-b border-gold/50 pb-1 text-xs font-bold uppercase tracking-[0.2em] text-gold hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {card.linkLabel}
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
