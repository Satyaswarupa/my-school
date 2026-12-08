import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteHeader } from './components/site-header/site-header';
import { FloatingCallButton } from './components/floating-call-button/floating-call-button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, FloatingCallButton],
  template: `
    <app-site-header class="sticky top-0 z-50 block w-full" />
    <router-outlet />
    <app-floating-call-button />
  `,
})
export class App {}
