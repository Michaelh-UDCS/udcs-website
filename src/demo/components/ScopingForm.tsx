import React from 'react';
import { Send } from 'lucide-react';
import { Section } from '../../components/ui/Section';
import { demoContent } from '../content';

export const ScopingForm: React.FC = () => {
  const { brand, scoping } = demoContent;

  return (
    <Section id="contact" background="default">
      <div className="reveal-on-scroll max-w-3xl mx-auto">
        <div className="text-center mb-12 md:mb-14">
          <p className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-4 font-sans">
            {scoping.badge}
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-cream mb-5 leading-tight">
            {scoping.heading}
          </h2>
          <p className="text-cream/70 text-base md:text-lg leading-relaxed font-light font-sans">
            {scoping.subhead}
          </p>
        </div>

        <div className="bg-navy/20 border border-gold/20 p-8 md:p-12 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/60 to-transparent"
            aria-hidden="true"
          />

          <form
            method="POST"
            action={brand.formSubmitEndpoint}
            acceptCharset="UTF-8"
            noValidate
            data-ud-scoping-form=""
            className="space-y-7"
          >
            <input type="hidden" name="_next" value={brand.thankYouUrl} />
            <input
              type="hidden"
              name="_subject"
              value="New Universal Dynamic Build Inquiry (Demo)"
            />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="text"
              name="_honey"
              className="hidden"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div>
                <label
                  htmlFor="ud-name"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2.5 font-sans"
                >
                  Full Name <span className="text-gold/60" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  id="ud-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="e.g. Alex Rivera"
                  aria-describedby="ud-err-name"
                  className="ud-input"
                />
                <span
                  id="ud-err-name"
                  className="text-xs text-red-400 mt-1.5 block min-h-[1rem]"
                  aria-live="polite"
                />
              </div>

              <div>
                <label
                  htmlFor="ud-company"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2.5 font-sans"
                >
                  Company
                </label>
                <input
                  id="ud-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Gulf Coast Fabrication LLC"
                  aria-describedby="ud-err-company"
                  className="ud-input"
                />
                <span
                  id="ud-err-company"
                  className="text-xs text-red-400 mt-1.5 block min-h-[1rem]"
                  aria-live="polite"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div>
                <label
                  htmlFor="ud-email"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2.5 font-sans"
                >
                  Email Address <span className="text-gold/60" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  id="ud-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="e.g. alex@company.com"
                  aria-describedby="ud-err-email"
                  className="ud-input"
                />
                <span
                  id="ud-err-email"
                  className="text-xs text-red-400 mt-1.5 block min-h-[1rem]"
                  aria-live="polite"
                />
              </div>

              <div>
                <label
                  htmlFor="ud-type"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2.5 font-sans"
                >
                  Primary Need <span className="text-gold/60" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <div className="relative">
                  <select
                    id="ud-type"
                    name="type"
                    required
                    defaultValue={scoping.inquiryOptions[0]}
                    aria-describedby="ud-err-type"
                    className="ud-input ud-input--select pr-8"
                  >
                    {scoping.inquiryOptions.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-charcoal-950 text-cream"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gold"
                    aria-hidden="true"
                  >
                    <svg
                      className="fill-current h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
                <span
                  id="ud-err-type"
                  className="text-xs text-red-400 mt-1.5 block min-h-[1rem]"
                  aria-live="polite"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="ud-message"
                className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2.5 font-sans"
              >
                Project Scope &amp; Bottlenecks <span className="text-gold/60" aria-hidden="true">*</span>
                <span className="sr-only"> (required)</span>
              </label>
              <textarea
                id="ud-message"
                name="message"
                rows={4}
                required
                minLength={10}
                placeholder="Example: quotes take too long, tickets get lost, budgets are a mystery, or our website costs too much..."
                aria-describedby="ud-err-message"
                className="ud-input ud-input--area"
              />
              <span
                id="ud-err-message"
                className="text-xs text-red-400 mt-1.5 block min-h-[1rem]"
                aria-live="polite"
              />
            </div>

            <button
              type="submit"
              data-ud-submit-btn=""
              className="group relative w-full min-h-12 border border-gold bg-gold text-charcoal-950 sm:bg-transparent sm:text-gold font-bold uppercase tracking-[0.2em] py-4 overflow-hidden transition-colors duration-500 hover:text-charcoal-950 flex items-center justify-center gap-3 text-xs cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-70"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span data-ud-submit-label="">{scoping.submitLabel}</span>
                <Send
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <span
                className="absolute inset-0 bg-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out hidden sm:block"
                aria-hidden="true"
              />
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
};
