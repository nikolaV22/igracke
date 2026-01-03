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
import { Toy, Kingdom, KINGDOM_NAMES, KINGDOM_ICONS } from '../../interfaces';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [
    CommonModule,
    MatSnackBarModule,
    BookLayoutComponent,
    SearchFilterComponent,
    ToyCardComponent,
    OwlHelperComponent
  ],
  templateUrl: './category.html',
  styleUrl: './category.scss'
})
export class CategoryComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private toyService = inject(ToyService);
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  toys$!: Observable<Toy[]>;
  kingdomId: Kingdom = 'slagalice';
  kingdomName = '';
  kingdomIcon = '';
  currentFilter: ToyFilter = {};

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.kingdomId = params.get('id') as Kingdom;
      this.kingdomName = KINGDOM_NAMES[this.kingdomId] || 'Nepoznato Kraljevstvo';
      this.kingdomIcon = KINGDOM_ICONS[this.kingdomId] || '';
      this.currentFilter = { kingdom: this.kingdomId };
      this.loadToys();
    });
  }

  loadToys(): void {
    this.toys$ = this.toyService.searchToys(this.currentFilter);
  }

  onFilterChange(filter: ToyFilter): void {
    this.currentFilter = { ...filter, kingdom: this.kingdomId };
    this.loadToys();
  }

  onFilterReset(): void {
    this.currentFilter = { kingdom: this.kingdomId };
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
    return `Dobrodosao u ${this.kingdomName}! Ovde mozes pronaci sve ${this.kingdomIcon} igracke.`;
  }
}
