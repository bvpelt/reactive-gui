import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
//  protected readonly title = signal('Home - Customer Order Management');

  constructor(titleService: Title) {
    titleService.setTitle('Home - Customer Order Management');
    // In your component or service
    titleService.setTitle('Home - Customer Order Management');
  }
}
