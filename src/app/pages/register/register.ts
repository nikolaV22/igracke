import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { AuthService } from '../../services';
import { OwlHelperComponent } from '../../components/owl-helper/owl-helper';
import {
  RegisterData,
  ToyType,
  Kingdom,
  TOY_TYPE_NAMES,
  KINGDOM_NAMES,
  KINGDOM_ICONS
} from '../../interfaces';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatSnackBarModule,
    MatStepperModule,
    OwlHelperComponent
  ],
  template: `
    <div class="register-page">
      <div class="magic-gate wide">
        <div class="gate-arch wide">
          <div class="arch-decoration">
            <span class="star">✨</span>
            <span class="star">🌟</span>
            <span class="star">✨</span>
          </div>
        </div>

        <mat-card class="register-card">
          <div class="card-header">
            <div class="magic-icon">📜</div>
            <h1>Svitak Registracije</h1>
            <p class="subtitle">Stvori svoj magični nalog</p>
          </div>

          <form (ngSubmit)="onRegister()" #registerForm="ngForm">
            <!-- Basic Info Section -->
            <div class="form-section">
              <h3>👤 Lični Podaci</h3>

              <div class="form-row">
                <mat-form-field appearance="outline">
                  <mat-label>Ime</mat-label>
                  <input
                    matInput
                    name="firstName"
                    [(ngModel)]="registerData.firstName"
                    required
                    minlength="2"
                    #firstNameField="ngModel"
                  />
                  <mat-icon matPrefix>person</mat-icon>
                  @if (firstNameField.invalid && firstNameField.touched) {
                    <mat-error>Ime je obavezno</mat-error>
                  }
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Prezime</mat-label>
                  <input
                    matInput
                    name="lastName"
                    [(ngModel)]="registerData.lastName"
                    required
                    minlength="2"
                    #lastNameField="ngModel"
                  />
                  <mat-icon matPrefix>person_outline</mat-icon>
                  @if (lastNameField.invalid && lastNameField.touched) {
                    <mat-error>Prezime je obavezno</mat-error>
                  }
                </mat-form-field>
              </div>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email adresa</mat-label>
                <input
                  matInput
                  type="email"
                  name="email"
                  [(ngModel)]="registerData.email"
                  required
                  email
                  #emailField="ngModel"
                />
                <mat-icon matPrefix>mail</mat-icon>
                @if (emailField.invalid && emailField.touched) {
                  <mat-error>Unesite ispravnu email adresu</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Telefon</mat-label>
                <input
                  matInput
                  type="tel"
                  name="phone"
                  [(ngModel)]="registerData.phone"
                  required
                  pattern="[0-9+\\-\\s]+"
                  #phoneField="ngModel"
                />
                <mat-icon matPrefix>phone</mat-icon>
                @if (phoneField.invalid && phoneField.touched) {
                  <mat-error>Unesite ispravan broj telefona</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Adresa</mat-label>
                <input
                  matInput
                  name="address"
                  [(ngModel)]="registerData.address"
                  required
                  #addressField="ngModel"
                />
                <mat-icon matPrefix>home</mat-icon>
                @if (addressField.invalid && addressField.touched) {
                  <mat-error>Adresa je obavezna</mat-error>
                }
              </mat-form-field>
            </div>

            <!-- Password Section -->
            <div class="form-section">
              <h3>🔐 Lozinka</h3>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Lozinka</mat-label>
                <input
                  matInput
                  [type]="hidePassword ? 'password' : 'text'"
                  name="password"
                  [(ngModel)]="registerData.password"
                  required
                  minlength="4"
                  #passwordField="ngModel"
                />
                <mat-icon matPrefix>lock</mat-icon>
                <button
                  type="button"
                  mat-icon-button
                  matSuffix
                  (click)="hidePassword = !hidePassword"
                >
                  <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                @if (passwordField.invalid && passwordField.touched) {
                  <mat-error>Lozinka mora imati minimum 4 karaktera</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Potvrdi lozinku</mat-label>
                <input
                  matInput
                  [type]="hideConfirmPassword ? 'password' : 'text'"
                  name="confirmPassword"
                  [(ngModel)]="confirmPassword"
                  required
                  #confirmField="ngModel"
                />
                <mat-icon matPrefix>lock_outline</mat-icon>
                <button
                  type="button"
                  mat-icon-button
                  matSuffix
                  (click)="hideConfirmPassword = !hideConfirmPassword"
                >
                  <mat-icon>{{ hideConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                @if (confirmPassword && confirmPassword !== registerData.password) {
                  <mat-error>Lozinke se ne poklapaju</mat-error>
                }
              </mat-form-field>
            </div>

            <!-- Preferences Section -->
            <div class="form-section">
              <h3>⭐ Omiljene Kategorije</h3>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Omiljeni tipovi igračaka</mat-label>
                <mat-select
                  name="favoriteTypes"
                  [(ngModel)]="registerData.favoriteTypes"
                  multiple
                >
                  @for (type of toyTypes; track type) {
                    <mat-option [value]="type">{{ toyTypeNames[type] }}</mat-option>
                  }
                </mat-select>
                <mat-icon matPrefix>toys</mat-icon>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Omiljena kraljevstva</mat-label>
                <mat-select
                  name="favoriteKingdoms"
                  [(ngModel)]="registerData.favoriteKingdoms"
                  multiple
                >
                  @for (kingdom of kingdoms; track kingdom) {
                    <mat-option [value]="kingdom">
                      {{ kingdomIcons[kingdom] }} {{ kingdomNames[kingdom] }}
                    </mat-option>
                  }
                </mat-select>
                <mat-icon matPrefix>castle</mat-icon>
              </mat-form-field>
            </div>

            <button
              mat-raised-button
              color="primary"
              type="submit"
              class="register-button"
              [disabled]="registerForm.invalid || passwordMismatch || isLoading"
            >
              @if (isLoading) {
                <mat-icon class="spinning">autorenew</mat-icon>
                Stvaranje magičnog naloga...
              } @else {
                <mat-icon>auto_awesome</mat-icon>
                Stvori Magični Nalog
              }
            </button>
          </form>

          <div class="login-link">
            <p>Već imaš nalog?</p>
            <a routerLink="/login" class="magic-link">
              🗝️ Uđi kroz Kapiju 🗝️
            </a>
          </div>
        </mat-card>

        <div class="gate-pillars wide">
          <div class="pillar left">
            <div class="pillar-top">🏯</div>
          </div>
          <div class="pillar right">
            <div class="pillar-top">🏯</div>
          </div>
        </div>
      </div>

      <app-owl-helper
        message="Dobrodošli! Popunite svitak sa svojim podacima da dobijete pristup svim čarobnim igračkama."
        position="bottom-right"
      />
    </div>
  `,
  styles: [`
    @use '../../styles/variables' as *;

    .register-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, $color-background 0%, $color-background-light 100%);
      padding: 2rem;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image:
          radial-gradient(circle at 20% 30%, rgba($color-gold, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba($color-burgundy, 0.1) 0%, transparent 50%);
        pointer-events: none;
      }
    }

    .magic-gate {
      position: relative;
      z-index: 1;

      &.wide {
        max-width: 600px;
        width: 100%;
      }
    }

    .gate-arch {
      position: absolute;
      top: -60px;
      left: 50%;
      transform: translateX(-50%);
      width: 300px;
      height: 80px;
      background: linear-gradient(180deg, $color-gold 0%, $color-gold-dark 100%);
      border-radius: 150px 150px 0 0;
      z-index: 0;

      &.wide {
        width: 400px;
      }

      &::before {
        content: '';
        position: absolute;
        top: 10px;
        left: 10px;
        right: 10px;
        height: 60px;
        background: linear-gradient(180deg, $color-paper 0%, $color-paper-dark 100%);
        border-radius: 140px 140px 0 0;
      }
    }

    .arch-decoration {
      position: absolute;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 20px;
      font-size: 1.5rem;
      z-index: 1;

      .star {
        animation: sparkle 2s ease-in-out infinite;

        &:nth-child(2) {
          animation-delay: 0.5s;
        }

        &:nth-child(3) {
          animation-delay: 1s;
        }
      }
    }

    @keyframes sparkle {
      0%, 100% { opacity: 0.5; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.2); }
    }

    .register-card {
      width: 100%;
      padding: 3rem 2rem 2rem;
      background: $color-paper !important;
      border: 3px solid $color-gold;
      border-radius: 8px;
      box-shadow: $shadow-book;
      position: relative;
      z-index: 1;
      max-height: 85vh;
      overflow-y: auto;
    }

    .card-header {
      text-align: center;
      margin-bottom: 1.5rem;

      .magic-icon {
        font-size: 3rem;
        margin-bottom: 0.5rem;
        animation: float 3s ease-in-out infinite;
      }

      h1 {
        font-family: $font-display;
        font-size: 1.6rem;
        color: $color-burgundy;
        margin-bottom: 0.5rem;
      }

      .subtitle {
        color: $color-text-light;
        font-style: italic;
      }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .form-section {
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px dashed $color-paper-dark;

      &:last-of-type {
        border-bottom: none;
      }

      h3 {
        font-family: $font-display;
        font-size: 1.1rem;
        color: $color-burgundy;
        margin-bottom: 1rem;
      }
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;

      @media (max-width: 500px) {
        grid-template-columns: 1fr;
      }
    }

    .full-width {
      width: 100%;
    }

    mat-form-field {
      margin-bottom: 0.5rem;
    }

    .register-button {
      width: 100%;
      padding: 1rem;
      font-size: 1.1rem;
      margin-top: 1rem;
      background: $color-burgundy !important;

      mat-icon {
        margin-right: 8px;
      }

      .spinning {
        animation: spin 1s linear infinite;
      }
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .login-link {
      text-align: center;
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid $color-paper-dark;

      p {
        color: $color-text-light;
        margin-bottom: 0.5rem;
      }

      .magic-link {
        color: $color-burgundy;
        text-decoration: none;
        font-weight: bold;
        transition: all 0.3s ease;

        &:hover {
          color: $color-gold-dark;
          text-shadow: 0 0 10px rgba($color-gold, 0.5);
        }
      }
    }

    .gate-pillars {
      position: absolute;
      bottom: -20px;
      left: -40px;
      right: -40px;
      display: flex;
      justify-content: space-between;
      pointer-events: none;

      &.wide {
        left: -50px;
        right: -50px;
      }

      .pillar {
        width: 40px;
        height: 100%;
        background: linear-gradient(180deg, $color-gold 0%, $color-gold-dark 100%);
        border-radius: 4px;

        .pillar-top {
          position: absolute;
          top: -30px;
          font-size: 1.5rem;
        }

        &.left .pillar-top {
          left: 5px;
        }

        &.right .pillar-top {
          right: 5px;
        }
      }
    }
  `]
})
export class RegisterComponent {
  registerData: RegisterData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    favoriteTypes: [],
    favoriteKingdoms: []
  };

  confirmPassword = '';
  hidePassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  toyTypes: ToyType[] = ['puzzle', 'figure', 'book', 'creative', 'board-game', 'plush', 'educational', 'building'];
  kingdoms: Kingdom[] = ['slagalice', 'suma-figura', 'biblioteka', 'dvorac', 'vitezova-kula', 'vilinska-livada'];

  toyTypeNames = TOY_TYPE_NAMES;
  kingdomNames = KINGDOM_NAMES;
  kingdomIcons = KINGDOM_ICONS;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  get passwordMismatch(): boolean {
    return this.confirmPassword !== '' && this.confirmPassword !== this.registerData.password;
  }

  onRegister(): void {
    if (this.passwordMismatch) {
      return;
    }

    this.isLoading = true;

    this.authService.register(this.registerData).subscribe(result => {
      if (result.success) {
        this.snackBar.open('✨ Magični nalog je stvoren! Dobrodošli! ✨', 'Zatvori', {
          duration: 3000,
          panelClass: 'success-snackbar'
        });
        this.router.navigate(['/home']);
      } else {
        this.snackBar.open('❌ ' + result.message, 'Zatvori', {
          duration: 3000,
          panelClass: 'error-snackbar'
        });
      }
      this.isLoading = false;
    });
  }
}
