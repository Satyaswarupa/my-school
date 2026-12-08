import { Component, HostListener, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface GalleryPhoto {
  src: string;
  alt: string;
  category: string;
}

@Component({
  selector: 'app-gallery-mosaic',
  imports: [],
  template: `
    @if (activeCategory() === 'All') {
      <section class="grid w-full grid-cols-1 gap-2.5 px-2.5 py-2.5 sm:grid-cols-2 lg:grid-cols-3">
        @for (photo of visibleAllPhotos(); track photo.src + photo.category) {
          <button
            type="button"
            class="relative block aspect-[4/3] cursor-zoom-in overflow-hidden transition-[scale,box-shadow] duration-300 ease-out hover:z-10 hover:scale-[1.04] hover:shadow-2xl motion-reduce:transition-none"
            [attr.aria-label]="'View ' + photo.alt"
            (click)="openPreview(photo, $event)"
          >
            <img [src]="photo.src" [alt]="photo.alt" class="size-full object-cover" />
          </button>
        }
      </section>
    } @else if (activeCategory() === 'Videos') {
      <section class="grid w-full grid-cols-1 gap-5 px-6 py-6 md:grid-cols-2 md:px-12 lg:px-[100px]">
        @for (video of videos; track video.id) {
          <div class="min-w-0 overflow-hidden rounded-lg bg-[#111]">
            <iframe
              [src]="video.embedUrl"
              [title]="video.title"
              class="aspect-video w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
        }
      </section>
    } @else if (filteredPhotos().length) {
      <section class="grid w-full grid-cols-1 gap-2.5 px-2.5 py-2.5 sm:grid-cols-2 lg:grid-cols-3">
        @for (photo of filteredPhotos(); track photo.src) {
          <button
            type="button"
            class="relative block aspect-[4/3] cursor-zoom-in overflow-hidden transition-[scale,box-shadow] duration-300 ease-out hover:z-10 hover:scale-[1.04] hover:shadow-2xl motion-reduce:transition-none"
            [attr.aria-label]="'View ' + photo.alt"
            (click)="openPreview(photo, $event)"
          >
            <img [src]="photo.src" [alt]="photo.alt" class="size-full object-cover" />
          </button>
        }
      </section>
    } @else {
      <p class="w-full py-20 text-center text-lg text-[#5e5e5e]">
        No photos in "{{ activeCategory() }}" yet - check back soon.
      </p>
    }

    @if (activeCategory() === 'All' && allPhotos().length > 6) {
      <div class="flex w-full items-center justify-center py-6">
        <button
          type="button"
          class="cursor-pointer text-brand-teal text-[24px] font-semibold underline"
          [attr.aria-expanded]="allPhotosExpanded()"
          (click)="allPhotosExpanded.update((expanded) => !expanded)"
        >
          {{ allPhotosExpanded() ? 'Show Fewer Moments' : 'Many More Moments' }}
        </button>
      </div>
    }

    @if (previewPhoto(); as preview) {
      <div
        class="photo-preview fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 md:px-8"
        [class]="preview.side === 'left' ? 'md:justify-start' : preview.side === 'right' ? 'md:justify-end' : ''"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="preview.photo.alt"
        (click)="closePreview()"
      >
        <div
          class="photo-preview-image relative"
          [style.transform-origin]="preview.side"
          (click)="$event.stopPropagation()"
        >
          <img
            [src]="preview.photo.src"
            [alt]="preview.photo.alt"
            class="block max-h-[85vh] max-w-[92vw] rounded-xl shadow-2xl md:max-w-[50vw]"
          />
          <button
            type="button"
            class="absolute top-3 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
            aria-label="Close image"
            (click)="closePreview()"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" class="size-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>
    }
  `,
  styles: `
    .photo-preview {
      animation: preview-fade 200ms ease-out;
    }

    .photo-preview-image {
      animation: preview-zoom 250ms ease-out;
    }

    @keyframes preview-fade {
      from {
        opacity: 0;
      }
    }

    @keyframes preview-zoom {
      from {
        opacity: 0;
        transform: scale(0.6);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .photo-preview,
      .photo-preview-image {
        animation: none;
      }
    }
  `,
})
export class GalleryMosaic {
  private readonly sanitizer = inject(DomSanitizer);

  readonly activeCategory = input('All');
  protected readonly allPhotosExpanded = signal(false);
  protected readonly previewPhoto = signal<{ photo: GalleryPhoto; side: 'left' | 'center' | 'right' } | null>(null);

  protected openPreview(photo: GalleryPhoto, event: MouseEvent): void {
    const tile = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const position = (tile.left + tile.width / 2) / window.innerWidth;
    const side = position < 1 / 3 ? 'left' : position > 2 / 3 ? 'right' : 'center';
    this.previewPhoto.set({ photo, side });
  }

  @HostListener('document:keydown.escape')
  protected closePreview(): void {
    this.previewPhoto.set(null);
  }

  protected readonly videos: { id: string; title: string; embedUrl: SafeResourceUrl }[] = [
    'tEvX8eNk9ZM',
    'V-I0c2vX0pg',
    'yaVDOc3m0J4',
    'rXKKq36jpPo',
    'Xc7PLrRht9c',
    'YA8BimiRFD0',
    'UIqKAQO8OGM',
    '8Lx-eOsJ2i0',
    'LznVHkFQMBg',
  ].map((id, index) => ({
    id,
    title: `My School video ${index + 1}`,
    embedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${id}`),
  }));

  private readonly photos: GalleryPhoto[] = [
    { src: 'assets/gallery/gallery-39.jpg', alt: 'Little graduates in caps and gowns', category: 'Events' },
    { src: 'assets/gallery/gallery-40.jpg', alt: 'Students presenting at the science fair', category: 'Academics' },
    { src: 'assets/gallery/gallery-29.jpg', alt: 'Geostationary satellite model at the science fair', category: 'Academics' },
    { src: 'assets/gallery/gallery-dance.jpg', alt: 'Students practising in the dance studio', category: 'Arts' },
    { src: 'assets/gallery/gallery-round-8.jpg', alt: 'Students learning keyboard in the music room', category: 'Arts' },
    { src: 'assets/gallery/gallery-round-5.jpg', alt: 'Student playing on the sports turf', category: 'Sports' },
    { src: 'assets/gallery/gallery-round-4.jpg', alt: 'Students doing yoga on the turf', category: 'Sports' },
    { src: 'assets/gallery/gallery-31.jpg', alt: 'Young children cheering on the lawn', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-11.jpg', alt: 'Mothers drumming together at a school event', category: 'Events' },
    { src: 'assets/gallery/gallery-7.jpg', alt: 'Grandparents Day celebration', category: 'Events' },
    { src: 'assets/gallery/gallery-33.jpg', alt: 'Dental health awareness session', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-round-10.jpg', alt: 'Ganesha idol at the school', category: 'Campus Life' },
    { src: 'assets/gallery/annual-function-1.jpg', alt: 'Small Steps Big Dreams annual day welcome', category: 'Events' },
    { src: 'assets/gallery/annual-function-2.jpg', alt: 'Classical dance performance at annual day', category: 'Events' },
    { src: 'assets/gallery/annual-function-3.jpg', alt: 'Students posing on stage at annual day', category: 'Events' },
    { src: 'assets/gallery/annual-function-5.jpg', alt: 'Journey Called Life dance performance', category: 'Events' },
    { src: 'assets/gallery/annual-function-6.jpg', alt: 'Diya dance performance at annual day', category: 'Events' },
    { src: 'assets/gallery/girl-standing.jpg', alt: 'Student speaking at the podium', category: 'Academics' },
    { src: 'assets/gallery/computer-room.jpg', alt: 'My School computer lab', category: 'Technology' },
    { src: 'assets/gallery/robotics.jpg', alt: 'My School robotics lab', category: 'Technology' },
    { src: 'assets/gallery/gallery-38.jpg', alt: 'Orientation Day stage set up on campus', category: 'Events' },
    { src: 'assets/gallery/gallery-memorial.jpg', alt: 'Students saluting at the Amar Jawan memorial', category: 'Events' },
    { src: 'assets/gallery/gallery-1.jpg', alt: 'Army officer guiding students during a drill', category: 'Events' },
    { src: 'assets/gallery/gallery-18.jpg', alt: 'Guests and army officer walking across campus', category: 'Events' },
    { src: 'assets/gallery/gallery-19.jpg', alt: 'School flag being hoisted on the turf', category: 'Events' },
    { src: 'assets/gallery/gallery-17.jpg', alt: 'Students performing martial arts in front of the tricolour', category: 'Sports' },
    { src: 'assets/gallery/gallery-26.jpg', alt: 'Students and teachers practising yoga on mats', category: 'Sports' },
    { src: 'assets/gallery/gallery-27.jpg', alt: 'Students doing yoga on the sports turf', category: 'Sports' },
    { src: 'assets/gallery/gallery-30.jpg', alt: 'Students playing chess in the classroom', category: 'Sports' },
    { src: 'assets/gallery/gallery-13.jpg', alt: 'Young student dressed up for Janmashtami', category: 'Events' },
    { src: 'assets/gallery/gallery-14.jpg', alt: 'Students celebrating Raksha Bandhan', category: 'Events' },
    { src: 'assets/gallery/gallery-21.jpg', alt: 'Decorated Ganesha pandal at school', category: 'Events' },
    { src: 'assets/gallery/gallery-29-b.jpg', alt: 'Ganesha procession with dhol at school', category: 'Events' },
    { src: 'assets/gallery/gallery-12.jpg', alt: 'Mothers dancing together in traditional attire', category: 'Events' },
    { src: 'assets/gallery/gallery-20.jpg', alt: 'Traditional procession with saffron flag', category: 'Events' },
    { src: 'assets/gallery/gallery-23.jpg', alt: 'Student in a tree costume on the red carpet', category: 'Events' },
    { src: 'assets/gallery/gallery-24.jpg', alt: 'Student dressed as a tree for fancy dress', category: 'Events' },
    { src: 'assets/gallery/gallery-8.jpg', alt: 'Teacher addressing an outdoor school event', category: 'Events' },
    { src: 'assets/gallery/gallery-15.jpg', alt: 'Students holding their achievement certificates', category: 'Academics' },
    { src: 'assets/gallery/gallery-2.jpg', alt: 'Guest speaker addressing students', category: 'Academics' },
    { src: 'assets/gallery/gallery-43.jpg', alt: 'Teacher guiding students in a classroom activity', category: 'Academics' },
    { src: 'assets/gallery/gallery-42.jpg', alt: 'Students doing clay modelling in class', category: 'Arts' },
    { src: 'assets/gallery/gallery-10.jpg', alt: 'Students gathered in the school library', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-16.jpg', alt: 'Students reading in the school library', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-22.jpg', alt: 'Event in the reading lounge', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-25.jpg', alt: 'Student at the Oxygen Cafe green corner', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-34.jpg', alt: 'Student council members with house flags', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-35.jpg', alt: 'Student council member receiving a sash', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-37.jpg', alt: 'Students at the school election booth', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-32.jpg', alt: 'Students at a health check-up camp', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-36.jpg', alt: 'Young students playing in the garden', category: 'Campus Life' },
    { src: 'assets/gallery/gallery-44.jpg', alt: 'Teacher meeting with parents', category: 'Campus Life' },
  ];

  protected readonly allPhotos = computed(() => this.photos);

  protected readonly visibleAllPhotos = computed(() =>
    this.allPhotosExpanded() ? this.allPhotos() : this.allPhotos().slice(0, 6),
  );

  protected readonly filteredPhotos = computed(() =>
    this.photos.filter((photo) => photo.category === this.activeCategory()),
  );
}
