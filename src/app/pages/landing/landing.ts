import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.html',
  styleUrl: './landing.scss'
})
export class LandingComponent {
  isOpening = false;

  constructor(private router: Router) {}

  openBook(): void {
    this.isOpening = true;
    setTimeout(() => {
      this.router.navigate(['/home']);
    }, 800);
  }
}
