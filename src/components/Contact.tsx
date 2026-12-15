import React from 'react';
import { Section } from './ui/Section';
import { Send } from 'lucide-react';
import { contactContent } from '../content/contact';
import { siteConfig } from '../config/siteConfig';

export const Contact: React.FC = () => {
  const {
    sectionId,
    badge,
    heading,
    subhead,
    inquiryOptions,
    platformOptions,
    paymentOptions,
  } = contactContent;
  const thankYouUrl = `${siteConfig.domain}/thank-you`;

  return (
    <Section id={sectionId}>
      <div className="reveal-on-scroll max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4">{badge}</p>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-cream mb-6">
            {heading}
          </h2>
          <p className="text-cream/70 text-lg leading-relaxed font-light">
            {subhead}
          </p>
        </div>

        <div className="bg-navy/20 border border-gold/10 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/50 to-transparent"></div>

          <form
            method="POST"
            action={siteConfig.formSubmitEndpoint}
            acceptCharset="UTF-8"
            className="space-y-8"
          >
            <input type="hidden" name="_next" value={thankYouUrl} />
            <input type="hidden" name="_subject" value="New Universal Dynamic Client Inquiry" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="true" />
            <input
              type="text"
              name="_honey"
              className="hidden"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                  Full Name <span className="text-gold/60">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="e.g. Sarah Jenkins"
                  className="ud-input"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                  Email Address <span className="text-gold/60">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="e.g. sarah@example.com"
                  className="ud-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="phone" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  maxLength={40}
                  autoComplete="tel"
                  placeholder="e.g. (979) 417-6489"
                  className="ud-input"
                />
              </div>

              <div>
                <label htmlFor="type" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                  Primary Need <span className="text-gold/60">*</span>
                </label>
                <div className="relative">
                  <select
                    id="type"
                    name="type"
                    required
                    defaultValue=""
                    className="ud-input ud-input--select"
                    title="Primary need"
                  >
                    <option value="" disabled className="bg-charcoal-950 text-cream">
                      Select a primary need
                    </option>
                    {inquiryOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-charcoal-950 text-cream">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gold">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                How can we help? <span className="text-gold/60">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={5000}
                rows={4}
                placeholder="Share your business, website goals, or local SEO needs..."
                className="ud-input ud-input--area"
              ></textarea>
            </div>

            {/* Progressive disclosure — platform / payments / URL optional */}
            <details className="border border-gold/15 bg-charcoal-950/40 open:border-gold/30">
              <summary className="cursor-pointer list-none min-h-11 px-4 py-3 text-left text-xs uppercase tracking-[0.18em] text-gold font-bold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold [&::-webkit-details-marker]:hidden">
                More details (optional)
              </summary>
              <div className="px-4 pb-5 pt-2 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <label htmlFor="currentUrl" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                    Current website
                  </label>
                  <input
                    type="url"
                    id="currentUrl"
                    name="currentUrl"
                    maxLength={2048}
                    autoComplete="url"
                    placeholder="https://… or leave blank"
                    className="ud-input"
                  />
                </div>

                <div>
                  <label htmlFor="currentPlatform" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                    Current platform
                  </label>
                  <div className="relative">
                    <select
                      id="currentPlatform"
                      name="currentPlatform"
                      defaultValue={platformOptions[0].value}
                      className="ud-input ud-input--select"
                      title="Current platform"
                    >
                      {platformOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-charcoal-950 text-cream">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gold">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="takesPaymentsOnline" className="block text-left text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
                    Online payments?
                  </label>
                  <div className="relative">
                    <select
                      id="takesPaymentsOnline"
                      name="takesPaymentsOnline"
                      defaultValue={paymentOptions[0].value}
                      className="ud-input ud-input--select"
                      title="Online payments"
                    >
                      {paymentOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-charcoal-950 text-cream">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gold">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                  </div>
                </div>
              </div>
            </details>

            <button
              type="submit"
              className="w-full min-h-11 bg-gold border border-gold text-charcoal-950 hover:bg-gold/90 font-bold uppercase tracking-[0.2em] py-4 transition-all duration-300 flex items-center justify-center gap-3 text-xs group cursor-pointer focus-visible:ring-1 focus-visible:ring-gold"
            >
              Send Message <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
};
