import { Component, signal } from '@angular/core';
import { figmaAssets } from '../../shared/figma-assets';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq-section',
  imports: [],
  template: `
    <section class="relative flex w-full flex-col items-start overflow-hidden bg-[#0c1a1d] px-6 py-10 md:px-12 lg:px-[100px] md:py-14">
      <p class="pointer-events-none absolute top-[70%] right-6 -translate-y-1/2 text-[110px] leading-none md:text-[172px] font-bold whitespace-nowrap text-white/5 select-none md:right-12 lg:right-[100px]">
        FAQ
      </p>
      <div class="relative flex w-full flex-col items-start gap-3.5 md:max-w-[254px]">
        <div class="flex items-center gap-3.5">
          <img [src]="assets.lineShortAlt3" alt="" class="h-px w-[46px]" />
          <span class="text-[18px] md:text-[22px] font-medium whitespace-nowrap text-white">Questions & Answers</span>
        </div>
        <h2 class="text-[32px] md:text-[40px] lg:text-[48px] leading-tight font-bold text-white">
          Got a<br />
          <span class="text-brand-orange">Question?</span>
        </h2>
      </div>
    </section>

    <section class="flex w-full flex-col items-start gap-5 bg-white px-6 pt-5 pb-10 md:px-12 lg:px-[100px] md:pb-16">
      <div class="flex w-full flex-col items-start gap-5">
        @for (faq of faqs; track faq.question; let i = $index) {
          <div class="flex w-full flex-col gap-2.5">
            <button
              type="button"
              class="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              [attr.aria-expanded]="openIndex() === i"
              (click)="toggle(i)"
            >
              <span class="text-[18px] md:text-[20px] font-semibold text-black">{{ faq.question }}</span>
              <img
                [src]="assets.chevronDown"
                alt=""
                class="size-10 shrink-0 transition-transform md:size-12"
                [class.rotate-180]="openIndex() !== i"
              />
            </button>
            <div class="grid w-full transition-[grid-template-rows] duration-300 ease-out" [style.grid-template-rows]="openIndex() === i ? '1fr' : '0fr'">
              <div class="overflow-hidden">
                <p class="pb-4 text-base whitespace-pre-line text-[#5e5e5e] md:text-lg">{{ faq.answer }}</p>
              </div>
            </div>
            <img [src]="assets.dividerThin" alt="" class="h-px w-full" />
          </div>
        }
      </div>
    </section>
  `,
})
export class FaqSection {
  protected readonly assets = figmaAssets;

  protected readonly faqs: FaqItem[] = [
    {
      question: 'At what age does My School accept students?',
      answer: 'We accept children of age 1 year, 9 months and above.',
    },
    {
      question: 'What are the hours and the schedules?',
      answer:
        'Working hours for Admin Department - (Monday to Saturday) 9:00 AM to 5:00 PM\n\nSchool Hours - 9:00 AM to 3:00 PM',
    },
    {
      question: 'What is the teacher student ratio?',
      answer:
        'We maintain an ideal teacher student ratio.\n\nFor Pre Primary - 2:20\n\nFor Primary - 1:35',
    },
    {
      question: 'What is My School’s learning/ teaching philosophy and curriculum?',
      answer:
        'My School’s Learning Philosophy: Conceptual based, no memorizing, logical reasoning and encourage why-why questioning among young minds.\n\n' +
        'My School’s Teaching Philosophy: Learn, Lead and Enjoy! Play-way method and theme based teaching. We believe every child should be given adequate opportunities for learning and expanding their wisdom because for us all children are equal but the speed of learning of every child differs.\n\n' +
        'My School’s Curriculum: CBSE',
    },
    {
      question: 'What are the steps to be followed for admissions?',
      answer:
        'Admission Steps: Online admission form sent on whatsapp number, after submitting successfully the students are activated online and enrolled with us. Once the documents are submitted and payments are made the admission is complete.',
    },
    {
      question: 'Are there active play opportunities to develop gross and fine motor skills?',
      answer:
        'Yes, to develop gross motor skills in children we have Zoomer kits, various activities that develop skills in different ways like how to catch a ball, hand-eye coordination, PE, Yoga and meditation.\n\n' +
        'To develop fine motor skills, we have activities for after school hours extra help to push start the grip and fine motor skills classes, texture based writing, recognition, follow instructions, sand-pit, wooden based alphabets, clay, kinesthetic clay and many more.',
    },
    {
      question: 'What is the educational background and qualifications of teachers?',
      answer:
        'Well-trained, Experienced and Certified Teachers/ Montessori tranning / Early child education/ B.ED. IS MANDATORY',
    },
    {
      question: 'Are meals and snacks provided?',
      answer: 'Yes, for Preschool (Playgroup & Nursery).',
    },
    {
      question: 'Is a transport facility provided?',
      answer: 'Yes',
    },
    {
      question: 'What are the programmes available at My School?',
      answer:
        'International and State Level Competitions, Spell Bee, Olympiad, Aryabhatta exams, Annual Gathering, sports week, teachers training and parents session.',
    },
  ];
  protected readonly openIndex = signal<number | null>(0);

  protected toggle(index: number): void {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
