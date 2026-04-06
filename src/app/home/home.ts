import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  showBanner: boolean = true;

  toggleBanner(): void {
    this.showBanner = !this.showBanner;
  }
}