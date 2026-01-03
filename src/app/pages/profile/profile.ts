import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { BookLayoutComponent } from '../../components/book-layout/book-layout';
import { OwlHelperComponent } from '../../components/owl-helper/owl-helper';
import { AuthService } from '../../services/auth.service';
import { User, ToyType, Kingdom, TOY_TYPE_NAMES, KINGDOM_NAMES, KINGDOM_ICONS } from '../../interfaces';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatChipsModule,
    BookLayoutComponent,
    OwlHelperComponent
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class ProfileComponent implements OnInit {
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);

  user: User | null = null;
  editData: Partial<User> = {};

  toyTypes = Object.entries(TOY_TYPE_NAMES).map(([value, label]) => ({ value: value as ToyType, label }));
  kingdoms = Object.entries(KINGDOM_NAMES).map(([value, label]) => ({
    value: value as Kingdom,
    label,
    icon: KINGDOM_ICONS[value as Kingdom]
  }));

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe(user => {
      this.user = user;
      if (user) {
        this.editData = {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          address: user.address,
          favoriteTypes: [...user.favoriteTypes],
          favoriteKingdoms: [...user.favoriteKingdoms]
        };
      }
    });
  }

  onSave(): void {
    this.authService.updateProfile(this.editData).subscribe(result => {
      this.snackBar.open(result.message, 'OK', {
        duration: 3000,
        panelClass: result.success ? 'success-snackbar' : 'error-snackbar'
      });
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.snackBar.open('Dovidenja! Vrati se uskoro.', 'OK', { duration: 3000 });
    this.router.navigate(['/home']);
  }

  getKingdomIcon(kingdom: Kingdom): string {
    return KINGDOM_ICONS[kingdom];
  }
}
