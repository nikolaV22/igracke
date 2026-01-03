import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Observable } from 'rxjs';
import { BookLayoutComponent } from '../../components/book-layout/book-layout';
import { OwlHelperComponent } from '../../components/owl-helper/owl-helper';
import { ReviewStarsComponent } from '../../components/review-stars/review-stars';
import { CartService } from '../../services/cart.service';
import { CartItem, CartItemStatus, STATUS_NAMES, STATUS_ICONS } from '../../interfaces';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatTooltipModule,
    BookLayoutComponent,
    OwlHelperComponent,
    ReviewStarsComponent
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  cartItems$: Observable<CartItem[]> = this.cartService.getCartItems();
  totalPrice$: Observable<number> = this.cartService.getTotalPrice();
  itemCount$: Observable<number> = this.cartService.getCartItemCount();

  statuses: CartItemStatus[] = ['rezervisano', 'pristiglo', 'otkazano'];

  getStatusName(status: CartItemStatus): string {
    return STATUS_NAMES[status];
  }

  getStatusIcon(status: CartItemStatus): string {
    return STATUS_ICONS[status];
  }

  canEdit(item: CartItem): boolean {
    return item.status === 'rezervisano';
  }

  canDelete(item: CartItem): boolean {
    return item.status === 'pristiglo';
  }

  canRate(item: CartItem): boolean {
    return item.status === 'pristiglo' && !item.userRating;
  }

  onStatusChange(item: CartItem, newStatus: CartItemStatus): void {
    this.cartService.updateItemStatus(item.id, newStatus);
    this.showMessage(`Status promenjen u "${this.getStatusName(newStatus)}"`);
  }

  onQuantityChange(item: CartItem, quantity: number): void {
    if (quantity > 0) {
      this.cartService.updateItemQuantity(item.id, quantity);
    }
  }

  onRate(item: CartItem, rating: number): void {
    const result = this.cartService.rateItem(item.id, rating);
    this.showMessage(result.message, result.success);
  }

  onDelete(item: CartItem): void {
    const result = this.cartService.removeItem(item.id);
    this.showMessage(result.message, result.success);
  }

  private showMessage(message: string, success = true): void {
    this.snackBar.open(message, 'OK', {
      duration: 3000,
      panelClass: success ? 'success-snackbar' : 'error-snackbar'
    });
  }
}
