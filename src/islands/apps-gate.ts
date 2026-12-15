/**
 * /apps access gate — vanilla island (production HTML has no React hydration).
 * Compares SHA-256 of the typed code to a fixed hex digest (plaintext is not in the repo).
 */
const STORAGE_KEY = 'udcs-apps-unlocked-v1';
/** SHA-256("chemfab-apps") — rotate by changing this digest + telling Michael the new code. */
const CODE_SHA256_HEX = 'a9c6eb5492d76eed182810111368dcee0da296bf5fcbf90221ec2ec270a02ee2';

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function showUnlocked(): void {
  const gate = document.getElementById('apps-gate');
  const list = document.getElementById('apps-list');
  if (gate) {
    gate.classList.add('hidden');
    gate.setAttribute('hidden', '');
    gate.setAttribute('data-apps-gate', 'unlocked');
  }
  if (list) {
    list.classList.remove('hidden');
    list.removeAttribute('hidden');
  }
}

function showError(): void {
  const err = document.getElementById('apps-gate-error');
  if (err) err.classList.remove('hidden');
}

async function tryUnlock(raw: string): Promise<boolean> {
  const hex = await sha256Hex(raw.trim());
  if (hex !== CODE_SHA256_HEX) return false;
  try {
    sessionStorage.setItem(STORAGE_KEY, CODE_SHA256_HEX);
  } catch {
    /* private mode — still unlock for this page view */
  }
  showUnlocked();
  return true;
}

function arm(): void {
  const gate = document.getElementById('apps-gate');
  if (!gate) return;

  try {
    if (sessionStorage.getItem(STORAGE_KEY) === CODE_SHA256_HEX) {
      showUnlocked();
      return;
    }
  } catch {
    /* ignore */
  }

  const form = document.getElementById('apps-gate-form') as HTMLFormElement | null;
  const input = document.getElementById('apps-gate-code') as HTMLInputElement | null;
  if (!form || !input) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const err = document.getElementById('apps-gate-error');
    if (err) err.classList.add('hidden');
    void tryUnlock(input.value).then((ok) => {
      if (!ok) showError();
    });
  });
}

function boot(): void {
  if (document.getElementById('apps-gate')) {
    arm();
    return;
  }
  const observer = new MutationObserver(() => {
    if (document.getElementById('apps-gate')) {
      observer.disconnect();
      arm();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
