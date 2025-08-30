import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private router = inject(Router);

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}

function inject(token: any) {
  // This would normally be imported from @angular/core
  // Using a placeholder here for the example
  return new Router();
}