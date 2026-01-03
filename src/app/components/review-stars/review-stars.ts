import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-review-stars',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './review-stars.html',
  styleUrl: './review-stars.scss'
})
export class ReviewStarsComponent {
  @Input() rating = 0;
  @Input() readonly = true;
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Output() ratingChange = new EventEmitter<number>();

  hoverRating = 0;
  stars = [1, 2, 3, 4, 5];

  getStarIcon(star: number): string {
    const activeRating = this.hoverRating || this.rating;
    if (star <= activeRating) return 'star';
    if (star - 0.5 <= activeRating) return 'star_half';
    return 'star_border';
  }

  onStarHover(star: number): void {
    if (!this.readonly) this.hoverRating = star;
  }

  onStarLeave(): void {
    this.hoverRating = 0;
  }

  onStarClick(star: number): void {
    if (!this.readonly) {
      this.rating = star;
      this.ratingChange.emit(star);
    }
  }
}
