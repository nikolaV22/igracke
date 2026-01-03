import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { BookLayoutComponent } from '../../components/book-layout/book-layout';
import { SearchFilterComponent } from '../../components/search-filter/search-filter';
import { ToyCardComponent } from '../../components/toy-card/toy-card';
import { OwlHelperComponent } from '../../components/owl-helper/owl-helper';
import { ToyService, ToyFilter } from '../../services/toy.service';
import { CartService } from '../../services/cart.service';
import { Toy } from '../../interfaces';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    CommonModule,
    MatSnackBarModule,
    BookLayoutComponent,
    SearchFilterComponent,
    ToyCardComponent,
    OwlHelperComponent
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss'
})
export class SearchComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private toyService = inject(ToyService);
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  toys$!: Observable<Toy[]>;
  currentFilter: ToyFilter = {};
  searchQuery = '';

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.currentFilter = {};

      const q = params.get('q');
      if (q) {
        this.searchQuery = q;
        this.currentFilter.name = q;
      }

      const ageMin = params.get('ageMin');
      if (ageMin) this.currentFilter.ageMin = +ageMin;

      const ageMax = params.get('ageMax');
      if (ageMax) this.currentFilter.ageMax = +ageMax;

      const ratingMin = params.get('ratingMin');
      if (ratingMin) this.currentFilter.ratingMin = +ratingMin;

      this.loadToys();
    });
  }

  loadToys(): void {
    this.toys$ = this.toyService.searchToys(this.currentFilter);
  }

  onFilterChange(filter: ToyFilter): void {
    this.currentFilter = filter;
    this.loadToys();
  }

  onFilterReset(): void {
    this.currentFilter = {};
    this.searchQuery = '';
    this.loadToys();
  }

  onAddToCart(toy: Toy): void {
    const result = this.cartService.addToCart(toy);
    this.snackBar.open(result.message, 'OK', {
      duration: 3000,
      panelClass: result.success ? 'success-snackbar' : 'error-snackbar'
    });
  }

  get owlMessage(): string {
    if (this.searchQuery) {
      return `Trazis "${this.searchQuery}"? Pomozi mi da pronadjem savrsenu igracku za tebe!`;
    }
    return 'Koristi filtere da pronadjes savrsenu igracku!';
  }
}
