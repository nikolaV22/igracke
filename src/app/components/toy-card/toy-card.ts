import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Toy, TARGET_GROUP_NAMES, TOY_TYPE_NAMES } from '../../interfaces';

@Component({
  selector: 'app-toy-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './toy-card.html',
  styleUrl: './toy-card.scss'
})
export class ToyCardComponent {
  @Input() toy!: Toy;
  @Output() addToCart = new EventEmitter<Toy>();

  get targetGroupName(): string {
    return TARGET_GROUP_NAMES[this.toy.targetGroup];
  }

  get typeName(): string {
    return TOY_TYPE_NAMES[this.toy.type];
  }

  get ageRange(): string {
    if (this.toy.ageMax >= 99) return `${this.toy.ageMin}+`;
    return `${this.toy.ageMin}-${this.toy.ageMax}`;
  }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) stars.push('star');
    if (hasHalf) stars.push('star_half');
    while (stars.length < 5) stars.push('star_border');
    return stars;
  }

  onAddToCart(event: Event): void {
    event.stopPropagation();
    this.addToCart.emit(this.toy);
  }
}
