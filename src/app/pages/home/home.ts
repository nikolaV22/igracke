import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Observable, map } from 'rxjs';
import { BookLayoutComponent } from '../../components/book-layout/book-layout';
import { ToyCardComponent } from '../../components/toy-card/toy-card';
import { ToyService } from '../../services/toy.service';
import { CartService } from '../../services/cart.service';
import { Toy, Kingdom, KINGDOM_NAMES, KINGDOM_ICONS } from '../../interfaces';

interface KingdomInfo {
  id: Kingdom;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatSnackBarModule,
    BookLayoutComponent,
    ToyCardComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  searchQuery = '';
  selectedKingdom: Kingdom | null = null;

  featuredToys$!: Observable<Toy[]>;
  bestRatedToys$!: Observable<Toy[]>;
  allToys$!: Observable<Toy[]>;

  kingdoms: KingdomInfo[] = [
    { id: 'slagalice', name: KINGDOM_NAMES['slagalice'], icon: KINGDOM_ICONS['slagalice'] },
    { id: 'suma-figura', name: KINGDOM_NAMES['suma-figura'], icon: KINGDOM_ICONS['suma-figura'] },
    { id: 'biblioteka', name: KINGDOM_NAMES['biblioteka'], icon: KINGDOM_ICONS['biblioteka'] },
    { id: 'dvorac', name: KINGDOM_NAMES['dvorac'], icon: KINGDOM_ICONS['dvorac'] },
    { id: 'vitezova-kula', name: KINGDOM_NAMES['vitezova-kula'], icon: KINGDOM_ICONS['vitezova-kula'] },
    { id: 'vilinska-livada', name: KINGDOM_NAMES['vilinska-livada'], icon: KINGDOM_ICONS['vilinska-livada'] }
  ];

  constructor(
    private router: Router,
    private toyService: ToyService,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadToys();
  }

  loadToys(): void {
    const toys$ = this.toyService.getToys();

    // Featured: newest or random selection (first 4)
    this.featuredToys$ = toys$.pipe(
      map(toys => toys.slice(0, 4))
    );

    // Best rated: rating >= 4, sorted by rating
    this.bestRatedToys$ = toys$.pipe(
      map(toys => toys
        .filter(t => t.rating >= 4)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4)
      )
    );

    // All toys or filtered by kingdom
    this.allToys$ = toys$.pipe(
      map(toys => this.selectedKingdom
        ? toys.filter(t => t.kingdom === this.selectedKingdom)
        : toys
      )
    );
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery } });
    }
  }

  selectKingdom(kingdom: Kingdom | null): void {
    this.selectedKingdom = kingdom;
    this.loadToys();
  }

  onAddToCart(toy: Toy): void {
    const result = this.cartService.addToCart(toy);
    this.snackBar.open(result.message, 'OK', {
      duration: 2000,
      panelClass: result.success ? 'success-snackbar' : 'error-snackbar'
    });
  }

  getKingdomIcon(kingdom: Kingdom): string {
    return KINGDOM_ICONS[kingdom];
  }

  getKingdomName(kingdom: Kingdom): string {
    return KINGDOM_NAMES[kingdom];
  }
}
