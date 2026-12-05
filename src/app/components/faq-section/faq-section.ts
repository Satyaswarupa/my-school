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
                <p class="pb-4 text-base text-[#5e5e5e] md:text-lg">{{ faq.answer }}</p>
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
      question: 'What makes My School different from other CBSE schools?',
      answer:
        'My School believes in the holistic 360-degree development of every child. We combine academic excellence with conceptual learning, individual attention, life skills, sports, creativity, emotional well-being and character development. Our approach bridges the gap between traditional schooling and the evolving needs of the modern world.',
    },
    {
      question: 'What is the educational philosophy of My School?',
      answer:
        'We believe that every child is a story waiting to unfold. Our educational philosophy focuses on nurturing curiosity, creativity, confidence and independent thinking. We encourage children to understand, question, explore and apply knowledge rather than simply memorise information. Our aim is to prepare children not just for examinations, but for life.',
    },
    {
      question: 'Which curriculum does My School follow, and which grades are offered?',
      answer:
        'My School, Wakad, follows the CBSE curriculum and offers education from Grade 1 to Grade 10. Our curriculum is enriched with innovative teaching methodologies, experiential learning and additional programmes that equip students with essential life skills.',
    },
    {
      question: 'What teaching methodologies are followed at My School?',
      answer:
        'We follow a combination of innovative and meaningful teaching methodologies, including: Question-Based Learning, Theme-Based Learning, Activity-Based Teaching, Experiential Learning, Project-Based Learning, Real-Life Concept Integration. These methodologies make learning engaging, interactive, meaningful and application-oriented.',
    },
    {
      question: 'How does the school ensure individual attention for every child?',
      answer:
        "We recognise that every child has unique strengths, abilities and learning needs. With limited class strength and dedicated educators, we focus on understanding each child's learning requirements, providing individual guidance and encouraging children to develop their full potential. step up programme .",
    },
    {
      question: 'What is the maximum number of students in each classroom?',
      answer:
        'My School maintains a class strength of 35 students per classroom. This allows teachers to provide individual attention, encourage active classroom participation and build meaningful relationships with students.',
    },
    {
      question: 'How are students assessed?',
      answer:
        'Our assessment approach focuses on understanding, application and overall learning progress rather than memorisation alone. Students are assessed through continuous assessments, written examinations, projects, classroom activities and practical learning experiences.',
    },
    {
      question: 'What additional programmes does My School offer beyond the CBSE curriculum?',
      answer:
        'To equip children with skills beyond academics, My School offers: German Language, Financial Literacy, Public Speaking, Robotics and Technology Education, Library Programme, SEWA - Social Empowerment through Work, Education and Action, Leadership Development, Social and Emotional Learning. These programmes help children develop essential skills for an increasingly competitive and evolving world.',
    },
    {
      question: 'How does My School prepare children for the future?',
      answer:
        'We prepare children for the future by developing critical thinking, problem-solving abilities, communication skills, technological awareness, financial literacy, creativity, emotional intelligence and adaptability. Alongside these skills, we emphasise strong values, discipline, responsibility and ethical decision-making.',
    },
    {
      question: 'What sports and physical activities are offered at My School?',
      answer:
        "Physical education is an integral part of our curriculum. Students receive exposure to a combination of modern and traditional Indian sports with PE teacher and by trained  commandos' , including: Cricket, Football, Pickleball, Mallakhamb, Archery, Rifle Shooting, Lathi-Kathi, Physical Drills. Our sports programme focuses on physical fitness, discipline, teamwork, resilience, confidence and sportsmanship.",
    },
    {
      question: 'What creative and extracurricular activities are available?',
      answer:
        'We provide children with opportunities to explore their interests and express their creativity through: Music, Dance, Drama and Theatre, Art and Craft, Drawing and Painting, Science Exhibitions, Cultural Celebrations. These activities encourage imagination, self-expression, confidence and talent development.',
    },
    {
      question: 'Does the school provide counselling and emotional well-being support?',
      answer:
        "Yes. At My School, emotional well-being is considered an important aspect of a child's overall development. Student counselling, social skills development and confidence-building activities help children understand their emotions, develop healthy relationships and navigate personal and academic challenges.",
    },
    {
      question: 'Does My School support children with special educational needs?',
      answer:
        "My School believes in inclusive education and supports children with mild to moderate special educational needs, subject to an individual assessment and the school's ability to accommodate their requirements. Admission and additional support requirements are determined through discussions with parents, considering the child's individual needs and the resources available within the school.",
    },
    {
      question: 'How does the school develop confidence, leadership and communication skills?',
      answer:
        'Students are encouraged to participate in public speaking, classroom discussions, theatre, sports, collaborative projects, leadership opportunities and community initiatives. These experiences help children overcome hesitation, express themselves confidently, take responsibility and develop independent decision-making abilities.',
    },
    {
      question: 'How does My School ensure the safety and security of students?',
      answer:
        'My School is committed to providing a safe, secure and child-friendly learning environment. Our campus facilities include: CCTV Surveillance, Medical Support., Safe Play Areas, Well-Ventilated Classrooms, Individual Student Storage Spaces. We believe that a secure and supportive environment is essential for effective learning and healthy development.',
    },
    {
      question: "How does the school communicate with parents regarding their child's progress?",
      answer:
        'We believe that education is a collaborative journey between parents, teachers and children. The school maintains communication through a dedicated parent communication app, open-house interactions and parent workshops. These platforms help parents remain informed and actively involved in their child\'s educational journey.',
    },
    {
      question: 'Is school transport available?',
      answer:
        'Yes. School transport facilities are available. Parents may contact the school administration for information regarding transport routes, pick-up and drop-off points, charges and availability.',
    },
    {
      question: 'What are the school timings?',
      answer:
        'The regular school timings for Grade 1 to Grade 10 are 9:00 a.m. to 3:15 p.m. Any changes in timings due to examinations, special events or school activities are communicated to parents in advance.',
    },
    {
      question: 'What is the admission procedure, and what documents are required?',
      answer:
        'Parents interested in seeking admission may contact the school admissions office to understand the admission process, grade-wise seat availability, eligibility criteria and required documentation. The admissions team will guide parents through the necessary formalities.',
    },
    {
      question: 'How can parents schedule a school visit?',
      answer:
        'Prospective parents are welcome to schedule a visit to My School, Wakad, to understand our educational philosophy, teaching methodologies, curriculum and campus facilities. Parents may contact the school admissions office or submit an enquiry through the school website to arrange a visit.',
    },
  ];
  protected readonly openIndex = signal<number | null>(0);

  protected toggle(index: number): void {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
