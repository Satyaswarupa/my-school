import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import emailjs from '@emailjs/browser';
import { figmaAssets } from '../../shared/figma-assets';
import { emailjsConfig } from '../../shared/emailjs-config';

interface EnquiryField {
  label: string;
  placeholder: string;
  type: 'text' | 'tel' | 'email';
  model: 'user_name' | 'user_phone' | 'user_email' | 'grade';
  required: boolean;
  autocomplete: string;
  options?: string[];
}

const GRADE_OPTIONS = ['NURSERY', 'LKG', 'UKG', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)];

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-enquiry-form-section',
  imports: [FormsModule],
  template: `
    <section id="lets-connect" class="flex w-full scroll-mt-24 flex-col items-center gap-10 bg-white px-6 py-10 md:px-12 lg:px-[100px] md:py-16 xl:flex-row xl:items-center xl:justify-between xl:gap-16">
      <img
        src="assets/creative/school-bag.png"
        alt=""
        class="order-last h-[320px] w-[280px] max-w-full shrink-0 object-contain object-center mix-blend-multiply md:h-[440px] md:w-[360px] xl:order-first xl:h-[600px] xl:w-[460px]"
      />

      <div class="flex w-full max-w-[640px] flex-col items-start gap-8 xl:self-stretch">
        <div class="flex flex-col items-start gap-3.5">
          <div class="flex items-center gap-3">
            <span class="h-px w-[46px] bg-[#007381]"></span>
            <span class="text-brand-teal text-[18px] md:text-[22px] font-medium">Send an Enquiry</span>
          </div>
          <h2 class="text-[32px] md:text-[40px] lg:text-[48px] font-bold text-black">
            Let's <span class="text-brand-teal">Connect</span>
          </h2>
        </div>

        <form
          #enquiryForm="ngForm"
          class="flex w-full flex-col gap-6 rounded-2xl border border-[#e6e6e6] bg-white p-6 shadow-[0_12px_40px_rgba(12,26,29,0.08)] md:p-8 xl:flex-1 xl:p-10"
          (ngSubmit)="submit(enquiryForm)"
        >
          <div class="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:flex-1 xl:content-evenly xl:gap-x-6 xl:gap-y-6">
            @for (field of fields; track field.model) {
              <label class="flex w-full flex-col gap-2">
                <span class="text-[15px] font-medium text-[#2a2a2a]">
                  {{ field.label }}
                  @if (field.required) {
                    <span class="text-brand-orange">*</span>
                  }
                </span>
                @if (field.options) {
                  <div class="relative w-full">
                    <select
                      [name]="field.model"
                      [required]="field.required"
                      [(ngModel)]="formData[field.model]"
                      class="h-12 w-full cursor-pointer appearance-none rounded-lg border border-[#d9d9d9] bg-[#fafafa] pr-10 pl-4 text-[16px] outline-none transition-colors focus:border-brand-teal focus:bg-white focus:ring-2 focus:ring-brand-teal/15 xl:h-14"
                      [class.text-[#9a9a9a]]="!formData[field.model]"
                      [class.text-brand-text]="formData[field.model]"
                    >
                      <option value="">Select</option>
                      @for (option of field.options; track option) {
                        <option [value]="option" class="text-brand-text">{{ option }}</option>
                      }
                    </select>
                    <svg
                      viewBox="0 0 24 24"
                      class="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#5e5e5e]"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                } @else {
                  <input
                    [type]="field.type"
                    [placeholder]="field.placeholder"
                    [name]="field.model"
                    [required]="field.required"
                    [attr.autocomplete]="field.autocomplete"
                    [(ngModel)]="formData[field.model]"
                    class="h-12 w-full rounded-lg border xl:h-14 border-[#d9d9d9] bg-[#fafafa] px-4 text-[16px] text-[#2a2a2a] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-brand-teal focus:bg-white focus:ring-2 focus:ring-brand-teal/15"
                  />
                }
              </label>
            }
          </div>

          @if (status() === 'success') {
            <p class="text-brand-teal w-full rounded-lg bg-brand-teal/5 px-4 py-3 text-base font-medium">
              Thanks! Your enquiry has been sent - we'll get back to you shortly.
            </p>
          } @else if (status() === 'error') {
            <p class="w-full rounded-lg bg-red-50 px-4 py-3 text-base font-medium text-red-600">
              Something went wrong sending your enquiry. Please try again in a moment.
            </p>
          }

          <button
            type="submit"
            [disabled]="status() === 'sending'"
            class="bg-brand-orange flex h-12 w-full xl:h-14 cursor-pointer items-center justify-center gap-2 rounded-lg px-6 text-[16px] md:text-[18px] font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ status() === 'sending' ? 'Sending…' : 'Submit Your Request' }}
            <img [src]="assets.telegramIcon" alt="" class="size-5" />
          </button>
        </form>
      </div>
    </section>
  `,
})
export class EnquiryFormSection {
  protected readonly assets = figmaAssets;
  private readonly route = inject(ActivatedRoute);

  protected readonly fields: EnquiryField[] = [
    { label: 'Parents Name', placeholder: 'Enter your name', type: 'text', model: 'user_name', required: true, autocomplete: 'name' },
    { label: 'Phone Number', placeholder: 'Enter your mobile number', type: 'tel', model: 'user_phone', required: true, autocomplete: 'tel' },
    { label: 'Email Address', placeholder: 'Enter your Email Address', type: 'email', model: 'user_email', required: true, autocomplete: 'email' },
    { label: 'Grade Applying for', placeholder: 'Select', type: 'text', model: 'grade', required: false, autocomplete: 'off', options: GRADE_OPTIONS },
  ];

  protected formData: Record<EnquiryField['model'], string> = {
    user_name: '',
    user_phone: '',
    user_email: this.route.snapshot.queryParamMap.get('email') ?? '',
    grade: '',
  };

  protected readonly status = signal<SubmitStatus>('idle');

  protected async submit(form: NgForm): Promise<void> {
    if (form.invalid) {
      return;
    }

    this.status.set('sending');
    try {
      await emailjs.send(emailjsConfig.serviceId, emailjsConfig.templateId, { ...this.formData }, {
        publicKey: emailjsConfig.publicKey,
      });
      this.status.set('success');
      // Reset to empty strings (not null) so the grade dropdown shows "Select" again.
      form.resetForm({ user_name: '', user_phone: '', user_email: '', grade: '' });
    } catch {
      this.status.set('error');
    }
  }
}
