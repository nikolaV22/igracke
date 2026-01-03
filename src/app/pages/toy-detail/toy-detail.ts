import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { Observable } from 'rxjs';
import { BookLayoutComponent } from '../../components/book-layout/book-layout';
import { ReviewStarsComponent } from '../../components/review-stars/review-stars';
import { ToyService } from '../../services/toy.service';
import { CartService } from '../../services/cart.service';
import { Toy, KINGDOM_NAMES, TOY_TYPE_NAMES, TARGET_GROUP_NAMES, REVIEWER_TYPE_NAMES, ReviewerType } from '../../interfaces';

@Component({
  selector: 'app-toy-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSnackBarModule,
    MatDividerModule,
    BookLayoutComponent,
    ReviewStarsComponent
  ],
  templateUrl: './toy-detail.html',
  styleUrl: './toy-detail.scss'
})
export class ToyDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toyService = inject(ToyService);
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  toy$!: Observable<Toy | undefined>;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.toy$ = this.toyService.getToyById(id);
  }

  getTypeName(toy: Toy): string {
    return TOY_TYPE_NAMES[toy.type];
  }

  getTargetGroupName(toy: Toy): string {
    return TARGET_GROUP_NAMES[toy.targetGroup];
  }

  getKingdomName(toy: Toy): string {
    return KINGDOM_NAMES[toy.kingdom];
  }

  getReviewerTypeName(type: ReviewerType): string {
    return REVIEWER_TYPE_NAMES[type];
  }

  getAgeRange(toy: Toy): string {
    if (toy.ageMax >= 99) return `${toy.ageMin}+ godina`;
    return `${toy.ageMin}-${toy.ageMax} godina`;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('sr-RS');
  }

  onAddToCart(toy: Toy): void {
    const result = this.cartService.addToCart(toy);
    this.snackBar.open(result.message, 'OK', {
      duration: 3000,
      panelClass: result.success ? 'success-snackbar' : 'error-snackbar'
    });
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }
}
