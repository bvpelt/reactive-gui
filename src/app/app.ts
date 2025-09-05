import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
//  protected readonly title = signal('Home - Customer Order Management');
  private router = inject(Router);
  //private routerLink = inject(RouterLink);
  //private routerLinkActive = inject(RouterLinkActive);
  public routerLinkActiveOptions = { exact: true };

  constructor(titleService: Title) {
    titleService.setTitle('Home - Customer Order Management');
    // In your component or service
    titleService.setTitle('Home - Customer Order Management');
  }
}
