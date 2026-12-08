import { Component, signal } from '@angular/core';
import { figmaAssets } from '../../shared/figma-assets';

interface TitleSegment {
  text: string;
  accent?: 'orange';
}

interface Reason {
  number: string;
  segments: TitleSegment[];
  description: string;
}

@Component({
  selector: 'app-reasons-section',
  imports: [],
  template: `
    <section class="bg-brand-teal flex w-full flex-col items-start gap-10 px-6 py-10 md:px-12 lg:px-[100px] md:py-16">
      <div class="flex flex-col gap-3.5">
        <div class="flex items-center gap-3.5">
          <img [src]="assets.lineShortAlt2" alt="" class="h-px w-[46px]" />
          <span class="text-[18px] md:text-[22px] font-medium text-white">Why Choose Us</span>
        </div>
        <h2 class="text-[32px] md:text-[40px] lg:text-[48px] leading-tight font-bold text-white">
          6 Reasons Parents<br />
          <span class="text-brand-orange">Never Look Back</span>
        </h2>
      </div>

      <div class="flex w-full flex-col items-start gap-5">
        @for (reason of reasons; track reason.number; let i = $index) {
          <div
            class="group relative flex w-full cursor-pointer flex-col items-start border-t border-b border-[rgba(255,255,255,0.2)] px-5 py-5"
            role="button"
            tabindex="0"
            [attr.aria-expanded]="expandedIndex() === i"
            (click)="toggle(i)"
            (keydown.enter)="toggle(i)"
            (keydown.space)="toggle(i); $event.preventDefault()"
          >
            <div
              [class]="
                'pointer-events-none absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-transparent transition-opacity duration-300 ease-out group-hover:opacity-100 ' +
                (expandedIndex() === i ? 'opacity-100' : 'opacity-0')
              "
            ></div>

            <div class="relative flex w-full items-center justify-between">
              <div class="flex items-start gap-5 font-bold text-white md:gap-20">
                <p class="text-[18px] md:text-[24px]">{{ reason.number }}</p>
                <p class="text-[22px] md:text-[30px]">
                  @for (segment of reason.segments; track segment.text) {
                    <span [class.text-brand-orange]="segment.accent === 'orange'">{{ segment.text }}</span>
                  }
                </p>
              </div>
              <img
                [src]="assets.navigateCircle"
                alt=""
                class="size-[30px] shrink-0 transition-transform duration-300"
                [class.rotate-90]="expandedIndex() === i"
              />
            </div>
            <div
              [class]="
                'relative grid w-full transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] ' +
                (expandedIndex() === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')
              "
            >
              <div class="overflow-hidden">
                <p
                  [class]="
                    'pt-5 text-[18px] text-white transition-opacity duration-300 ease-out group-hover:opacity-100 ' +
                    (expandedIndex() === i ? 'opacity-100' : 'opacity-0')
                  "
                >
                  {{ reason.description }}
                </p>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class ReasonsSection {
  protected readonly assets = figmaAssets;

  protected readonly expandedIndex = signal<number | null>(null);

  protected toggle(index: number): void {
    this.expandedIndex.set(this.expandedIndex() === index ? null : index);
  }

  protected readonly reasons: Reason[] = [
    {
      number: '01',
      segments: [{ text: 'Holistic ' }, { text: '360 degree Development', accent: 'orange' }],
      description:
        'We focus equally on academics, sports, creativity, communication skills, emotional intelligence, and character development.',
    },
    {
      number: '02',
      segments: [{ text: 'Conceptual & Mindful ' }, { text: 'Teaching Philosophy', accent: 'orange' }],
      description:
        'Our teaching methods encourage understanding and application rather than memorisation, helping students build strong conceptual foundations.',
    },
    {
      number: '03',
      segments: [{ text: 'Individual' }, { text: ' Attention', accent: 'orange' }],
      description:
        'With limited class sizes and dedicated educators, every child receives personalised guidance and support.',
    },
    {
      number: '04',
      segments: [{ text: 'Future-Ready ' }, { text: 'Skills', accent: 'orange' }],
      description:
        'Students gain exposure to public speaking, financial literacy, robotics, leadership, social responsibility, and technology from an early age.',
    },
    {
      number: '05',
      segments: [{ text: 'Continuous Parent & ' }, { text: 'Community Engagement', accent: 'orange' }],
      description:
        'The school deeply involves parents through workshops, open-house interactions, and community service projects. They view education as a collaborative journey where parents, teachers, and children work closely together to reinforce learning and core values.',
    },
    {
      number: '06',
      segments: [{ text: 'Social Responsibility & ' }, { text: 'Community Care', accent: 'orange' }],
      description:
        'They maintain a small, tight-knit family feel while giving back to society. This includes providing award schemes, scholarships, and free education (including uniforms and shoes) for at least one underprivileged child per class.',
    },
  ];
}
