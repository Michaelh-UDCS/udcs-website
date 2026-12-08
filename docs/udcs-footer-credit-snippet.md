# UDCS footer credit snippet (client sites)

Source of truth: **udcs-global-skills** → `ultimate_web_architect` **§3E**.

Use on **new builds / redesigns only**. Do not retrofit onto live sites in a drive-by. First expected use: ChemFab redesign (replace the live “Website by Astrem” pattern).

## Rules (must keep)

| Rule | Detail |
| :--- | :--- |
| Visible text | `Website by Universal Dynamic` (link only the brand name) |
| URL | `https://universal-dynamic.com` |
| Tab | Same tab — **no** `target="_blank"` |
| `rel` | Default `noopener nofollow` (`sponsored` only if the contract frames paid placement) |
| Style | Tiny muted copyright-line credit; WCAG AA contrast; link hit target ≥ 44×44 CSS px via padding; visible gold / focus ring |
| Schema | **Never** put UDCS / this credit in JSON-LD, `sameAs`, `creator`, or `publisher` |
| Address | **Never** mention `327 Redwood` or any home street address |

## React component (this repo)

```tsx
import { UdcsCredit } from '../components/UdcsCredit';

// Sit next to © {year} {businessName} in the shared footer
<UdcsCredit />
```

## Copy-paste HTML (static / any stack)

Place in the footer copyright row. Tune `color` to keep **AA** on the footer background; keep the padded hit target and focus ring.

```html
<p style="margin:0;font-size:11px;font-weight:400;letter-spacing:normal;line-height:1.35;color:rgba(224,224,224,0.6);">
  Website by
  <a
    href="https://universal-dynamic.com"
    rel="noopener nofollow"
    style="display:inline-flex;align-items:center;min-height:44px;padding:0 8px;font-size:11px;font-weight:400;letter-spacing:normal;color:inherit;text-decoration:none;"
    onfocus="this.style.outline='1px solid #c5a572'; this.style.outlineOffset='2px';"
    onblur="this.style.outline='none';"
  >Universal Dynamic</a>
</p>
```

Prefer a stylesheet over inline `onfocus` when the host site already has a focus-visible ring utility:

```html
<p class="udcs-credit">
  Website by
  <a class="udcs-credit__link" href="https://universal-dynamic.com" rel="noopener nofollow">Universal Dynamic</a>
</p>
```

```css
.udcs-credit {
  margin: 0;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: normal;
  line-height: 1.35;
  color: rgba(224, 224, 224, 0.6); /* adjust until AA on the footer bg */
}
.udcs-credit__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 0.5rem;
  font: inherit;
  color: inherit;
  text-decoration: none;
}
.udcs-credit__link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}
.udcs-credit__link:focus-visible {
  outline: 1px solid #c5a572;
  outline-offset: 2px;
}
```
