import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Toy, Kingdom, ToyType, TargetGroup, Review } from '../interfaces';
import { MOCK_TOYS } from '../data/mock-toys';

export interface ToyFilter {
  name?: string;
  description?: string;
  type?: ToyType;
  kingdom?: Kingdom;
  ageMin?: number;
  ageMax?: number;
  targetGroup?: TargetGroup;
  priceMin?: number;
  priceMax?: number;
  ratingMin?: number;
  productionDateFrom?: Date;
  productionDateTo?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ToyService {
  private toys = new BehaviorSubject<Toy[]>(MOCK_TOYS);

  getToys(): Observable<Toy[]> {
    return this.toys.asObservable();
  }

  getToyById(id: number): Observable<Toy | undefined> {
    return this.toys.pipe(
      map(toys => toys.find(toy => toy.id === id))
    );
  }

  getToysByKingdom(kingdom: Kingdom): Observable<Toy[]> {
    return this.toys.pipe(
      map(toys => toys.filter(toy => toy.kingdom === kingdom))
    );
  }

  searchToys(filter: ToyFilter): Observable<Toy[]> {
    return this.toys.pipe(
      map(toys => toys.filter(toy => {
        if (filter.name && !toy.name.toLowerCase().includes(filter.name.toLowerCase())) return false;
        if (filter.description && !toy.description.toLowerCase().includes(filter.description.toLowerCase())) return false;
        if (filter.type && toy.type !== filter.type) return false;
        if (filter.kingdom && toy.kingdom !== filter.kingdom) return false;
        if (filter.ageMin !== undefined && toy.ageMax < filter.ageMin) return false;
        if (filter.ageMax !== undefined && toy.ageMin > filter.ageMax) return false;
        if (filter.targetGroup && filter.targetGroup !== 'all' && toy.targetGroup !== 'all' && toy.targetGroup !== filter.targetGroup) return false;
        if (filter.priceMin !== undefined && toy.price < filter.priceMin) return false;
        if (filter.priceMax !== undefined && toy.price > filter.priceMax) return false;
        if (filter.ratingMin !== undefined && toy.rating < filter.ratingMin) return false;
        if (filter.productionDateFrom && toy.productionDate < filter.productionDateFrom) return false;
        if (filter.productionDateTo && toy.productionDate > filter.productionDateTo) return false;
        return true;
      }))
    );
  }

  addReview(toyId: number, review: Omit<Review, 'id'>): void {
    const currentToys = this.toys.value;
    const toyIndex = currentToys.findIndex(t => t.id === toyId);
    if (toyIndex !== -1) {
      const toy = { ...currentToys[toyIndex] };
      const newReview = { ...review, id: Math.max(...toy.reviews.map(r => r.id), 0) + 1 };
      toy.reviews = [...toy.reviews, newReview];
      toy.rating = this.calculateAverageRating(toy.reviews);
      const updatedToys = [...currentToys];
      updatedToys[toyIndex] = toy;
      this.toys.next(updatedToys);
    }
  }

  private calculateAverageRating(reviews: { rating: number }[]): number {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }
}
