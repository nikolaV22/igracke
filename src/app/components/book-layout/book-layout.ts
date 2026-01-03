import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-book-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatBadgeModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './book-layout.html',
  styleUrl: './book-layout.scss'
})
export class BookLayoutComponent {
  @Input() showLeftPage = true;
  @Input() leftPageTitle = '';
  @Input() rightPageTitle = '';
  @Input() currentPage = 1;

  cartCount$: Observable<number>;
  isLoggedIn$: Observable<boolean>;

  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {
    this.cartCount$ = this.cartService.getCartItemCount();
    this.isLoggedIn$ = this.authService.getIsLoggedIn();
  }
}
