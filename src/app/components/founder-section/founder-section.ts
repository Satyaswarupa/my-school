import { Component, computed, signal } from '@angular/core';
import { figmaAssets } from '../../shared/figma-assets';

@Component({
  selector: 'app-founder-section',
  imports: [],
  styles: `
    .poem-scroll {
      scrollbar-width: thin;
      scrollbar-color: var(--color-brand-teal) transparent;
    }
    .poem-scroll::-webkit-scrollbar {
      width: 4px;
    }
    .poem-scroll::-webkit-scrollbar-track {
      background: transparent;
    }
    .poem-scroll::-webkit-scrollbar-thumb {
      background-color: var(--color-brand-teal);
      border-radius: 999px;
    }
    /* Expanded poem column takes the founder column's height (instead of setting it), so Read Less lines up with the caption. */
    @media (min-width: 1024px) {
      .poem-col-expanded {
        contain: size;
      }
      /* Let the scrolling poem fill the column down to Read Less rather than keeping the preview's height. */
      .poem-col-expanded .poem-scroll {
        max-height: none !important;
      }
    }
  `,
  template: `
    <section class="relative mx-auto flex w-full max-w-[1440px] flex-col items-start gap-10 overflow-hidden px-6 py-10 md:px-12 lg:px-[100px] md:py-16 md:min-h-[779px]">
      <div class="relative flex w-full flex-col items-start gap-8 lg:flex-row lg:gap-10">
        <div class="flex w-full max-w-[740px] shrink-0 flex-col items-start gap-3.5 lg:w-[58%]">
          <div class="flex items-center gap-3">
            <img [src]="assets.lineShortAlt" alt="" class="h-px w-[46px]" />
            <span class="text-brand-teal text-[16px] md:text-[18px] font-medium">Meet the Visionary</span>
          </div>
          <h2 class="text-[32px] md:text-[40px] lg:text-[48px] font-bold text-black">
            About Our <span class="text-brand-orange">Founder</span>
          </h2>
        </div>

        <div class="flex w-full flex-col items-start gap-6">
          <p class="text-brand-teal text-[18px] md:text-[20px] font-semibold">
            My School is more than a workplace-it's a family dedicated to shaping confident, responsible, and
            future-ready citizens who make a positive impact on the world.
          </p>
        </div>
      </div>

      <div class="relative flex w-full flex-col items-start gap-8 lg:flex-row lg:gap-10">
        <div class="flex w-full max-w-[740px] shrink-0 flex-col items-center gap-4 lg:-mt-6 lg:w-[58%] lg:items-start">
          <img
            src="assets/creative/founder.jpg"
            alt="Dr. Mona Chadda Founder of My School"
            class="h-auto w-full max-w-[460px] rounded-lg"
          />
          <div class="mt-2 flex w-full max-w-[460px] flex-col items-center">
            <p class="w-fit border-b-2 border-black pb-1 text-[18px] md:text-[22px] font-bold text-black">Dr. Mona Chadda</p>
            <p class="text-base text-black">Founder, My School</p>
          </div>
        </div>

        <div class="flex w-full flex-col items-start gap-6 lg:-mt-5 lg:self-stretch" [class.poem-col-expanded]="expanded()">
          <p class="w-fit border-b-2 border-black pb-1 text-[18px] md:text-[20px] font-bold text-black">"Heart of a Teacher"</p>

          <div
            #poemBox
            class="flex w-full flex-col gap-2 text-[18px] md:text-[20px] leading-snug lg:leading-[1.41] font-normal whitespace-pre-line text-[#2a2a2a]"
            [class.poem-scroll]="expanded()"
            [style.max-height.px]="expanded() ? collapsedHeight() : null"
            [class.overflow-y-auto]="expanded()"
            [class.min-h-0]="expanded()"
            [class.flex-1]="expanded()"
            [class.pr-3]="expanded()"
          >
            @for (stanza of visibleStanzas(); track $index) {
              <p>{{ stanza }}</p>
            }
          </div>
          <button
            type="button"
            class="inline-flex w-fit cursor-pointer items-center gap-1 text-[18px] font-medium text-black md:text-[20px] lg:mt-auto lg:mb-2"
            (click)="toggleExpanded(poemBox)"
          >
            {{ expanded() ? 'Read Less ←' : 'Read More →' }}
          </button>
        </div>
      </div>
    </section>
  `,
})
export class FounderSection {
  protected readonly assets = figmaAssets;

  protected readonly expanded = signal(false);
  protected readonly collapsedHeight = signal<number | null>(null);

  protected readonly poemStanzas: string[] = [
    [
      'A child arrives like a mystery box,',
      'With puzzle pieces inside,',
      'Some are broken, some are missing,',
      'And others simply hide.',
    ].join('\n'),
    [
      'The heart of a teacher brings them together,',
      'Helping the child to see,',
      'The hidden potential that lies within,',
      'And all that the child can be.',
    ].join('\n'),
    [
      'A teacher does more than impart knowledge,',
      'She creates a space to grow,',
      'Where children feel safe, valued and loved,',
      'And are never afraid to explore.',
    ].join('\n'),
    [
      'She nurtures confidence, kindness and courage,',
      'Teaches responsibility and respect,',
      'Encourages strengths, embraces weaknesses,',
      'And sees potential, not just intellect.',
    ].join('\n'),
    [
      'A teacher with a heart for children',
      'Knows what teaching is all about.',
      'She may not have all the answers,',
      'But on this, she has no doubt.',
    ].join('\n'),
    ['When asked which subject she loved to teach,', 'She answered with a smile,'].join('\n'),
    ["It's not the subject that matters…", "It's all about teaching the CHILD."].join('\n'),
    '- Dr. Mona Chadda',
  ];
  protected readonly previewStanzas = [
    ...this.poemStanzas.slice(0, 4),
    this.poemStanzas[4].split('\n').slice(0, 1).join('\n'),
  ];

  protected readonly visibleStanzas = computed(() => (this.expanded() ? this.poemStanzas : this.previewStanzas));

  protected toggleExpanded(poemBox: HTMLElement): void {
    // Lock the expanded (scrollable) poem to the collapsed preview's height so the layout doesn't jump.
    if (!this.expanded()) {
      this.collapsedHeight.set(poemBox.offsetHeight);
    }
    this.expanded.update((value) => !value);
  }
}
