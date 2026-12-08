import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';

@Component({
  selector: 'app-mission-highlight-section',
  styles: `
    .reveal {
      opacity: 0;
      transform: translateY(28px);
      transition:
        opacity 0.8s ease-out,
        transform 0.8s ease-out;
    }
    .is-visible .reveal {
      opacity: 1;
      transform: none;
    }

    .bar {
      transform: scaleX(0);
      transition: transform 0.7s ease-out 0.4s;
    }
    .is-visible .bar {
      transform: scaleX(1);
    }

    .underline-draw {
      background-image: linear-gradient(currentColor, currentColor);
      background-repeat: no-repeat;
      background-position: 0 92%;
      background-size: 0% 4px;
      transition: background-size 0.9s ease-out;
    }
    .is-visible .underline-draw {
      background-size: 100% 4px;
    }

    .shine {
      background: linear-gradient(
        110deg,
        var(--color-brand-orange) 0%,
        var(--color-brand-orange) 40%,
        #ffd2b3 50%,
        var(--color-brand-teal) 60%,
        var(--color-brand-teal) 100%
      );
      background-size: 250% 100%;
      background-position: 100% 0;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: shine 5s ease-in-out 1.6s infinite;
    }
    @keyframes shine {
      0%,
      60% {
        background-position: 100% 0;
      }
      100% {
        background-position: -150% 0;
      }
    }

    .glow {
      animation: drift 12s ease-in-out infinite alternate;
    }
    .glow-alt {
      animation-delay: -6s;
    }
    @keyframes drift {
      from {
        transform: translate(0, 0) scale(1);
      }
      to {
        transform: translate(60px, 40px) scale(1.15);
      }
    }

    /* Delays come last so they win over the transition shorthands above. */
    .delay-1 {
      transition-delay: 0.3s;
    }
    .delay-2 {
      transition-delay: 0.6s;
    }

    .caret {
      display: inline-block;
      width: 3px;
      height: 0.9em;
      margin-left: 2px;
      vertical-align: -0.1em;
      background: var(--color-brand-orange);
      animation: caret-blink 0.8s steps(1) infinite;
    }
    @keyframes caret-blink {
      50% {
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .reveal,
      .bar,
      .underline-draw {
        transition: none;
      }
      .shine,
      .glow {
        animation: none;
      }
    }
  `,
  template: `
    <section
      class="bg-brand-mist relative flex w-full flex-col items-center overflow-hidden px-6 py-16 text-center md:px-12 md:py-24 lg:px-[100px]"
      [class.is-visible]="done()"
    >
      <div aria-hidden="true" class="glow bg-brand-orange/15 pointer-events-none absolute -top-24 -left-24 size-72 rounded-full blur-3xl"></div>
      <div aria-hidden="true" class="glow glow-alt bg-brand-teal/15 pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full blur-3xl"></div>

      <div class="relative flex max-w-[1000px] flex-col items-center gap-8 md:gap-10">
        <p
          class="text-brand-text text-[26px] leading-snug font-bold md:text-[36px] lg:text-[44px]"
          [attr.aria-label]="fullText"
        >
          @for (segment of segments; track $index) {
            <span aria-hidden="true" [class]="segment.class">@for (ch of segment.chars; track ch.i) {<span [class.invisible]="ch.i >= typed()">{{ ch.c }}</span>@if (ch.i === typed() - 1 && !done()) {<span class="caret"></span>}}</span>
          }
        </p>

        <div class="bar bg-brand-orange h-1 w-20 rounded-full"></div>

        <p class="reveal flex flex-col gap-1 text-[22px] font-semibold delay-2 md:flex-row md:gap-3 md:text-[28px] lg:text-[32px]">
          <span class="shine">Learning Beyond Academics. Growing Beyond Expectations.</span>
        </p>
      </div>
    </section>
  `,
})
export class MissionHighlightSection {
  private readonly rawSegments: { text: string; class: string }[] = [
    { text: 'Bridging the gap between ', class: '' },
    { text: 'traditional schooling', class: 'text-brand-teal underline-draw' },
    { text: ' and the evolving needs of the ', class: '' },
    { text: 'modern world.', class: 'text-brand-orange underline-draw delay-1' },
  ];

  protected readonly fullText = this.rawSegments.map((s) => s.text).join('');

  // Each character carries its global index so the template can reveal them in order.
  protected readonly segments = (() => {
    let i = 0;
    return this.rawSegments.map((s) => ({ class: s.class, chars: [...s.text].map((c) => ({ c, i: i++ })) }));
  })();

  protected readonly typed = signal(0);
  protected readonly done = signal(false);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    let timer: ReturnType<typeof setInterval> | undefined;
    destroyRef.onDestroy(() => clearInterval(timer));

    const finish = () => {
      this.typed.set(this.fullText.length);
      this.done.set(true);
    };

    const startTyping = () => {
      const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        finish();
        return;
      }
      timer = setInterval(() => {
        const next = this.typed() + 1;
        this.typed.set(next);
        if (next >= this.fullText.length) {
          clearInterval(timer);
          // Short pause with the caret gone before the follow-up animations start.
          setTimeout(() => this.done.set(true), 250);
        }
      }, 45);
    };

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') {
        finish();
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            startTyping();
          }
        },
        { threshold: 0.3 },
      );
      observer.observe(host);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
