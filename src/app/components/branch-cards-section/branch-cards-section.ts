import { Component } from '@angular/core';
import { figmaAssets } from '../../shared/figma-assets';

interface BranchCard {
  theme: 'light' | 'orange';
  bgColor: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  address: string;
  phone: string;
  directionsUrl: string;
  amenities: string;
  locationIcon: string;
  callIcon: string;
  lineIcon: string;
  primaryBtnClass: string;
  secondaryBtnClass: string;
}

@Component({
  selector: 'app-branch-cards-section',
  imports: [],
  template: `
    <!-- On desktop each card is a subgrid spanning 6 shared rows, so tag/title/address/phone/amenities/buttons line up across both cards. -->
    <section class="flex w-full flex-col lg:grid lg:grid-cols-2 lg:grid-rows-[repeat(6,auto)]">
      @for (card of cards; track card.titleLine2) {
        <div
          class="flex w-full flex-col items-start px-6 py-10 md:px-12 lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:px-[75px] lg:py-10 lg:pl-[100px]"
          [style.backgroundColor]="card.bgColor"
        >
          <div class="flex items-center gap-3">
            <img [src]="card.lineIcon" alt="" class="h-px w-[46px]" />
            <span class="text-[18px] md:text-[20px] font-medium" [class.text-black]="card.theme === 'light'" [class.text-white]="card.theme === 'orange'">
              {{ card.tag }}
            </span>
          </div>

          <p class="mt-8 max-w-[555px] text-[30px] leading-tight font-bold md:text-[36px] lg:mt-[60px] lg:text-[44px]" [class.text-black]="card.theme === 'light'" [class.text-white]="card.theme === 'orange'">
            <span>{{ card.titleLine1 }}</span> {{ card.titleLine2 }}
          </p>

          <div class="mt-5 flex max-w-[555px] items-start gap-3">
            <img [src]="card.locationIcon" alt="" class="size-6 shrink-0" />
            <p class="text-[16px] md:text-[18px] whitespace-pre-line" [class.text-black]="card.theme === 'light'" [class.text-white]="card.theme === 'orange'">{{ card.address }}</p>
          </div>

          <div class="mt-5 flex items-center gap-3">
            <img [src]="card.callIcon" alt="" class="size-6" />
            <p class="text-[16px] md:text-[18px]" [class.text-black]="card.theme === 'light'" [class.text-white]="card.theme === 'orange'">
              {{ card.phone }}
            </p>
          </div>

          <p class="mt-5 max-w-[555px] text-[16px] md:text-[18px]" [class.text-[#323232]]="card.theme === 'light'" [class.text-[#dcdcdc]]="card.theme === 'orange'">
            {{ card.amenities }}
          </p>

          <div class="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              [href]="card.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded px-6 py-4 text-[16px] font-semibold whitespace-nowrap md:text-[18px] xl:px-10 xl:py-5"
              [class]="card.primaryBtnClass"
            >
              Get Directions
            </a>
            <a href="#" class="rounded px-6 py-4 text-[16px] font-semibold whitespace-nowrap md:text-[18px] xl:px-10 xl:py-5" [class]="card.secondaryBtnClass">Book Visit</a>
          </div>
        </div>
      }
    </section>
  `,
})
export class BranchCardsSection {
  protected readonly cards: BranchCard[] = [
    {
      theme: 'light',
      bgColor: 'rgba(238,238,238,0.9)',
      tag: 'Main Campus - Est. 2023',
      titleLine1: 'MY SCHOOL,',
      titleLine2: 'Wakad Campus',
      address:
        'Sr.no. 85/6A, My School, near Decathlon Wakad, Tathawade, Pune, Pimpri-Chinchwad, Maharashtra 411033',
      phone: '+91-8055000123',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=18.6111205,73.7515798',
      amenities: '- Smart Classrooms   - Library   - CCTV  - Digital Boards',
      locationIcon: figmaAssets.mdiLocation,
      callIcon: figmaAssets.callIconTeal,
      lineIcon: figmaAssets.lineShortAlt,
      primaryBtnClass: 'bg-brand-orange text-white',
      secondaryBtnClass: 'border border-black text-black',
    },
    {
      theme: 'orange',
      bgColor: 'rgba(243,104,19,0.98)',
      tag: 'Orignal Campus - Est. 2012',
      titleLine1: 'First School,',
      titleLine2: 'Pimpri Campus',
      address:
        'First School, Dairy Farm Road, Near Softy Junction, Shastri Nagar, Pimpri Colony, Pune, Pimpri-Chinchwad, Maharashtra 411017',
      phone: '+91-8087725164',
      directionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=First+School%2C+Dairy+Farm+Road%2C+Near+Softy+Junction%2C+Shastri+Nagar%2C+Pimpri+Colony%2C+Pune%2C+Maharashtra+411017',
      amenities: '- Smart Classrooms  - Library   - CCTV   - Digital Boards',
      locationIcon: figmaAssets.mdiLocationWhite,
      callIcon: figmaAssets.callIconWhite,
      lineIcon: figmaAssets.lineShortAlt2,
      primaryBtnClass: 'bg-brand-teal text-white',
      secondaryBtnClass: 'border border-white text-white',
    },
  ];
}
