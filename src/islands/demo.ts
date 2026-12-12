/**
 * Standalone Vanilla JS Island for /demo
 * Handles Workflow Suite tabs, Bid/Dispatch interactive toggles,
 * optional manifest-gated background videos, and scoping form validation.
 * (reveal, hero-glow, nav, calculator, sticky-cta, and analytics run via shared islands.)
 */

interface MediaManifest {
  heroVideo?: boolean;
  workflowVideo?: boolean;
}

if (typeof window !== 'undefined') {
  const initDemo = (root: HTMLElement) => {
    if (root.dataset.udInitialized === 'true') return;
    root.dataset.udInitialized = 'true';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Workflow Suite tabs (click, arrow keys, pointer-fine hover intent)
    const tablist = root.querySelector<HTMLElement>('[role="tablist"]');
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-ud-tab]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-ud-panel]'));
    let activeModuleId = tabs[0]?.dataset.udTab ?? 'estimating';
    let hoverTimer: number | null = null;

    const activateModule = (moduleId: string, focusTab = false) => {
      if (!moduleId) return;
      activeModuleId = moduleId;

      tabs.forEach((tab) => {
        const selected = tab.dataset.udTab === moduleId;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.tabIndex = selected ? 0 : -1;
        if (selected && focusTab) {
          tab.focus();
        }
      });

      panels.forEach((panel) => {
        const isActive = panel.dataset.udPanel === moduleId;
        panel.dataset.active = isActive ? 'true' : 'false';
        if (isActive) {
          panel.removeAttribute('inert');
          (panel as HTMLElement & { inert: boolean }).inert = false;
        } else {
          panel.setAttribute('inert', '');
          (panel as HTMLElement & { inert: boolean }).inert = true;
        }

        if (isActive && moduleId === 'procurement') {
          const procPanel = panel.querySelector<HTMLElement>('.ud-proc-panel');
          if (procPanel) {
            procPanel.classList.remove('is-playing');
            void procPanel.offsetWidth;
            procPanel.classList.add('is-playing');
          }
        }
      });
    };

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.udTab;
        if (id && id !== activeModuleId) {
          activateModule(id);
        } else if (id === 'procurement') {
          activateModule(id);
        }
      });

      if (isFinePointer) {
        tab.addEventListener('mouseenter', () => {
          const id = tab.dataset.udTab;
          if (!id || id === activeModuleId) return;
          if (hoverTimer !== null) window.clearTimeout(hoverTimer);
          hoverTimer = window.setTimeout(() => {
            activateModule(id);
          }, 140);
        });

        tab.addEventListener('mouseleave', () => {
          if (hoverTimer !== null) {
            window.clearTimeout(hoverTimer);
            hoverTimer = null;
          }
        });
      }

      tab.addEventListener('keydown', (e: KeyboardEvent) => {
        if (!tabs.length) return;
        let nextIndex: number | null = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIndex = (index + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          e.preventDefault();
          const targetId = tabs[nextIndex]?.dataset.udTab;
          if (targetId) activateModule(targetId, true);
        }
      });
    });

    if (tablist && tabs.length > 0) {
      activateModule(activeModuleId);
    }

    // 2. Interactive Preview Buttons (Bid Package & Dispatch to Shop Floor)
    const wireActionToggle = (
      btnSelector: string,
      statusSelector: string,
      busyAttr: 'compiling' | 'dispatching',
      delayMs: number,
      idleClasses: string[],
      readyClasses: string[],
    ) => {
      const btn = root.querySelector<HTMLButtonElement>(btnSelector);
      const status = root.querySelector<HTMLElement>(statusSelector);
      if (!btn) return;

      let timerId: number | null = null;

      btn.addEventListener('click', () => {
        const state = btn.dataset.state || 'idle';
        if (state === 'busy') return;

        if (state === 'ready') {
          if (timerId !== null) window.clearTimeout(timerId);
          btn.dataset.state = 'idle';
          btn.removeAttribute('aria-busy');
          const idleText = btn.dataset.labelIdle || '';
          btn.textContent = idleText;
          btn.classList.remove(...readyClasses);
          btn.classList.add(...idleClasses);
          if (status) status.textContent = idleText;
          return;
        }

        btn.dataset.state = 'busy';
        btn.disabled = true;
        btn.setAttribute('aria-busy', 'true');
        const busyLabel =
          busyAttr === 'compiling'
            ? btn.dataset.labelCompiling || 'Compiling bid…'
            : btn.dataset.labelDispatching || 'Dispatching…';
        btn.textContent = busyLabel;
        if (status) status.textContent = busyLabel;

        timerId = window.setTimeout(() => {
          btn.dataset.state = 'ready';
          btn.disabled = false;
          btn.removeAttribute('aria-busy');
          const readyText = btn.dataset.labelReady || '';
          btn.textContent = readyText;
          btn.classList.remove(...idleClasses);
          btn.classList.add(...readyClasses);
          if (status) status.textContent = readyText;
        }, delayMs);
      });
    };

    const goldIdle = ['bg-gold', 'border-gold', 'text-charcoal-950', 'hover:bg-cream'];
    const emeraldReady = ['bg-emerald-500', 'border-emerald-400', 'text-charcoal-950', 'hover:bg-emerald-400'];

    wireActionToggle('[data-ud-bid-btn]', '[data-ud-bid-status]', 'compiling', 900, goldIdle, emeraldReady);
    wireActionToggle('[data-ud-dispatch-btn]', '[data-ud-dispatch-status]', 'dispatching', 700, goldIdle, emeraldReady);

    // 3. Optional manifest-gated background videos (prevents 404s when mp4s are absent)
    const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-ud-video]'));
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
    );
    if (videos.length > 0 && !prefersReducedMotion && !saveData) {
      fetch('/media-manifest.json', { cache: 'no-cache' })
        .then((res) => (res.ok ? (res.json() as Promise<MediaManifest>) : {}))
        .then((manifest: MediaManifest) => {
          videos.forEach((video) => {
            const key = video.dataset.udVideo as keyof MediaManifest | undefined;
            const src = video.dataset.src;
            if (!key || !src || !manifest[key]) return;
            video.addEventListener(
              'playing',
              () => {
                video.dataset.ready = 'true';
              },
              { once: true },
            );
            video.src = src;
            video.play().catch(() => {});
          });
        })
        .catch(() => {});
    }

    // 4. Scoping Form Validation (native FormSubmit POST preserved)
    const form = root.querySelector<HTMLFormElement>('[data-ud-scoping-form]');
    if (form) {
      const submitBtn = form.querySelector<HTMLButtonElement>('[data-ud-submit-btn]');
      const fields = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          'input:not([type="hidden"]):not([name="_honey"]), select, textarea',
        ),
      );

      const getErrorEl = (field: HTMLElement): HTMLElement | null => {
        const errId = field.getAttribute('aria-describedby');
        return errId ? root.querySelector<HTMLElement>(`#${errId}`) : null;
      };

      const setFieldError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
        const errEl = getErrorEl(field);
        if (field.checkValidity()) {
          field.removeAttribute('aria-invalid');
          if (errEl) errEl.textContent = '';
          return true;
        }

        field.setAttribute('aria-invalid', 'true');
        if (errEl) {
          if (field.validity.valueMissing) {
            errEl.textContent = 'This field is required.';
          } else if (field.validity.typeMismatch) {
            errEl.textContent = 'Please enter a valid email address.';
          } else if (field.validity.tooShort) {
            errEl.textContent = `Please enter at least ${field.getAttribute('minlength') || 10} characters.`;
          } else {
            errEl.textContent = field.validationMessage || 'Please check this field.';
          }
        }
        return false;
      };

      fields.forEach((field) => {
        const clearOnInput = () => {
          if (field.getAttribute('aria-invalid') === 'true') {
            setFieldError(field);
          }
        };
        field.addEventListener('input', clearOnInput);
        field.addEventListener('change', clearOnInput);
      });

      form.addEventListener('submit', (e: SubmitEvent) => {
        if (!form.checkValidity()) {
          e.preventDefault();
          let firstInvalid: HTMLElement | null = null;
          fields.forEach((field) => {
            const valid = setFieldError(field);
            if (!valid && !firstInvalid) {
              firstInvalid = field;
            }
          });
          firstInvalid?.focus();
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          const labelSpan = submitBtn.querySelector('[data-ud-submit-label]');
          if (labelSpan) {
            labelSpan.textContent = 'Sending…';
          } else {
            submitBtn.textContent = 'Sending…';
          }
        }
      });
    }
  };

  const boot = () => {
    const existing = document.querySelector<HTMLElement>('.ud-demo');
    if (existing) {
      initDemo(existing);
      return;
    }

    if (!document.body) return;
    let observer: MutationObserver | null = null;
    const timeoutId = window.setTimeout(() => {
      observer?.disconnect();
    }, 5000);

    observer = new MutationObserver(() => {
      const found = document.querySelector<HTMLElement>('.ud-demo');
      if (found) {
        window.clearTimeout(timeoutId);
        observer?.disconnect();
        initDemo(found);
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
