import { Component } from '@angular/core';

@Component({
  selector: 'app-floating-call-button',
  host: { class: 'fixed top-1/2 right-3 z-40 -translate-y-1/2 md:right-5' },
  styles: `
    @keyframes float-bob {
      0%,
      100% {
        transform: translateY(-14px);
      }
      50% {
        transform: translateY(14px);
      }
    }
    .float-bob {
      animation: float-bob 3s ease-in-out infinite;
    }
    .float-bob:hover {
      animation-play-state: paused;
    }
    @media (prefers-reduced-motion: reduce) {
      .float-bob {
        animation: none;
      }
    }
  `,
  template: `
    <a
      href="tel:+918055000123"
      aria-label="Call My School on +91-8055000123"
      class="float-bob bg-brand-teal flex flex-col items-center gap-2.5 rounded-full px-2 py-3.5 text-white shadow-[0_8px_20px_rgba(0,115,129,0.4)] ring-2 ring-white/80"
    >
      <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/15">
        <svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true">
          <path
            d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
          />
        </svg>
      </span>
      <span class="text-[13px] font-semibold tracking-wide whitespace-nowrap [writing-mode:vertical-rl]">
        +91-8055000123
      </span>
    </a>
  `,
})
export class FloatingCallButton {}
