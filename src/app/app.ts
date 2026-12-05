import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteHeader } from './components/site-header/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader],
  template: `
    <app-site-header class="sticky top-0 z-50 block w-full" />
    <router-outlet />
  `,
})
export class App {}
