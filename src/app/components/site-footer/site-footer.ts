import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { figmaAssets } from '../../shared/figma-assets';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  template: `
    <footer class="bg-brand-ink-soft flex w-full flex-col items-start gap-[78px] px-6 py-10 md:px-12 lg:px-[100px] md:py-20">
      <div class="grid w-full grid-cols-1 items-start gap-10 md:grid-cols-[200px_minmax(0,376px)] md:justify-between md:gap-x-16 xl:grid-cols-[minmax(240px,458px)_200px_minmax(300px,376px)] xl:items-stretch xl:gap-x-8">
        <div class="flex w-full flex-col items-start gap-10 md:col-span-2 xl:col-span-1">
          <div class="flex items-center gap-3">
            <img [src]="assets.logo" alt="My School logo" class="size-[90px] object-cover" />
            <div class="flex items-center overflow-hidden rounded-lg">
              <span class="bg-brand-orange px-[6px] py-[5px] text-[24px] font-bold text-white">MY</span>
              <span class="bg-brand-teal px-[6px] py-[5px] text-[24px] font-bold text-white">SCHOOL</span>
            </div>
          </div>
          <p class="text-[16px] leading-7 text-[#dedede] md:text-[18px]">
            Learning Beyond Academics.<br />
            Growing Beyond Expectations.<br />
           A learner-centric CBSE institution serving Pune since 2012.
          </p>
          <div class="-mt-4 flex flex-col items-start gap-2 text-[14px] leading-6 text-[#dedede] md:text-[16px] xl:mt-auto">
            <p>
              Sr.no. 85/6A, My School, near Decathlon Wakad,<br />
              Tathawade, Pune, Pimpri-Chinchwad, Maharashtra 411033
            </p>
            <a href="tel:+918055000123" class="transition-colors hover:text-brand-orange">+91-8055000123</a>
          </div>
        </div>

        <div class="flex w-full flex-col items-start gap-10">
          <p class="text-brand-orange w-full text-[18px] md:text-[20px] font-medium">Navigation</p>
          <nav class="flex w-full flex-col items-start gap-5 text-[16px] md:text-[18px] text-[#dedede]">
            @for (link of navLinks; track link.label) {
              @if (link.external) {
                <a [href]="link.href" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-brand-orange">
                  {{ link.label }}
                </a>
              } @else {
                <a [routerLink]="link.href" class="transition-colors hover:text-brand-orange">{{ link.label }}</a>
              }
            }
          </nav>
        </div>

        <div class="flex w-full max-w-[376px] flex-col items-start gap-10">
          <p class="text-brand-orange text-[18px] md:text-[20px] font-medium">Blog</p>
          <div class="flex w-full flex-col items-start gap-5">
            <div class="flex w-full flex-col items-start gap-5">
              <p class="w-full text-[16px] md:text-[18px] text-[#dedede]">
                Parenting tips, events &amp; school updates - straight to your inbox.
              </p>
              <form class="flex w-full items-stretch" (submit)="goToSubscribe(); $event.preventDefault()">
                <div class="flex flex-1 items-center border border-[#5a7a80] px-2.5 py-5">
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    [value]="footerEmail()"
                    (input)="footerEmail.set($any($event.target).value)"
                    class="w-full bg-transparent text-base text-white outline-none placeholder:text-[#b3b3b3]"
                  />
                </div>
                <button
                  type="submit"
                  class="bg-brand-orange flex w-[145px] shrink-0 cursor-pointer items-center justify-center px-4 py-5"
                >
                  <span class="text-base font-semibold text-white">Get Started</span>
                </button>
              </form>
            </div>
            <p class="text-base text-[#dedede]">Mon - Sat - 9:00 am - 3:00 pm</p>
            <div class="flex items-center gap-4">
              <a href="https://www.instagram.com/myschool.wakad?stkn=MXZ3endueW16MTV3aQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="flex size-6 items-center justify-center transition-opacity hover:opacity-75">
                <img [src]="assets.instagram" alt="" class="size-6" />
              </a>
              <a href="https://www.linkedin.com/in/my-school-199915383" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="flex size-6 items-center justify-center transition-opacity hover:opacity-75">
                <img [src]="assets.linkedin" alt="" class="size-6" />
              </a>
              <a href="https://www.facebook.com/share/1CCBUxHnZy/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="flex size-6 items-center justify-center transition-opacity hover:opacity-75">
                <img [src]="assets.facebook" alt="" class="size-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="flex w-full flex-col items-start gap-5">
        <img [src]="assets.footerDivider" alt="" class="h-px w-full" />
        <div class="flex w-full flex-col items-start justify-between gap-2 text-base text-[#dedede] sm:flex-row sm:items-center">
          <p>© 2026 My School, Wakad. All rights reserved.</p>
          <p>Wakad &amp; Pimpri - Pune - Maharashtra - India</p>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly assets = figmaAssets;

  protected readonly footerEmail = signal('');

  protected readonly navLinks: { label: string; href: string; external?: boolean }[] = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Admissions & Academics', href: '/admissions' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Our Branches', href: '/branches' },
    { label: 'Blog', href: 'https://www.monachadda.com/blog', external: true },
  ];

  // Newsletter sign-up lives in the footer of the founder's site; the email can't be prefilled cross-site.
  protected goToSubscribe(): void {
    this.footerEmail.set('');
    window.location.href = 'https://www.monachadda.com/#SITE_FOOTER';
  }
}
