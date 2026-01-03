import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { BookLayoutComponent } from '../../components/book-layout/book-layout';
import { OwlHelperComponent } from '../../components/owl-helper/owl-helper';
import { Kingdom, KINGDOM_NAMES, KINGDOM_ICONS } from '../../interfaces';

interface KingdomInfo {
  id: Kingdom;
  name: string;
  icon: string;
  description: string;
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
    BookLayoutComponent,
    OwlHelperComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  searchQuery = '';

  kingdoms: KingdomInfo[] = [
    { id: 'slagalice', name: KINGDOM_NAMES['slagalice'], icon: KINGDOM_ICONS['slagalice'], description: 'Puzzle, LEGO, konstruktori' },
    { id: 'suma-figura', name: KINGDOM_NAMES['suma-figura'], icon: KINGDOM_ICONS['suma-figura'], description: 'Figure, lutke, plisanci' },
    { id: 'biblioteka', name: KINGDOM_NAMES['biblioteka'], icon: KINGDOM_ICONS['biblioteka'], description: 'Knjige, edukativne igracke' },
    { id: 'dvorac', name: KINGDOM_NAMES['dvorac'], icon: KINGDOM_ICONS['dvorac'], description: 'Kreativne igracke, boje' },
    { id: 'vitezova-kula', name: KINGDOM_NAMES['vitezova-kula'], icon: KINGDOM_ICONS['vitezova-kula'], description: 'Drustvene igre' },
    { id: 'vilinska-livada', name: KINGDOM_NAMES['vilinska-livada'], icon: KINGDOM_ICONS['vilinska-livada'], description: 'Igracke za bebe (0-3)' }
  ];

  constructor(private router: Router) {}

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery } });
    }
  }
}
