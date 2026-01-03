import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services';
import { OwlHelperComponent } from '../../components/owl-helper/owl-helper';
import { LoginCredentials } from '../../interfaces';

@Component({
  selector: 'app-login',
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
    MatSnackBarModule,
    OwlHelperComponent
  ],
  template: `
    <div class="login-page">
      <div class="magic-gate">
        <div class="gate-arch">
          <div class="arch-decoration">
            <span class="star">✨</span>
            <span class="star">⭐</span>
            <span class="star">✨</span>
          </div>
        </div>

        <mat-card class="login-card">
          <div class="card-header">
            <div class="keyhole">🔑</div>
            <h1>Kapija Čarobnog Sveta</h1>
            <p class="subtitle">Unesite svoje čarobne reči za ulazak</p>
          </div>

          <form (ngSubmit)="onLogin()" #loginForm="ngForm">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email adresa</mat-label>
              <input
                matInput
                type="email"
                name="email"
                [(ngModel)]="credentials.email"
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
              <mat-label>Lozinka</mat-label>
              <input
                matInput
                [type]="hidePassword ? 'password' : 'text'"
                name="password"
                [(ngModel)]="credentials.password"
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

            <button
              mat-raised-button
              color="primary"
              type="submit"
              class="login-button"
              [disabled]="loginForm.invalid || isLoading"
            >
              @if (isLoading) {
                <mat-icon class="spinning">autorenew</mat-icon>
                Otvaranje kapije...
              } @else {
                <mat-icon>door_front</mat-icon>
                Uđi u Čarobni Svet
              }
            </button>
          </form>

          <div class="register-link">
            <p>Nemaš nalog?</p>
            <a routerLink="/register" class="magic-link">
              ✨ Stvori novi magični nalog ✨
            </a>
          </div>

          <div class="demo-credentials">
            <p><strong>Demo nalozi:</strong></p>
            <p>petar&#64;test.com / petar123</p>
            <p>ana&#64;test.com / ana123</p>
          </div>
        </mat-card>

        <div class="gate-pillars">
          <div class="pillar left">
            <div class="pillar-top">🏰</div>
          </div>
          <div class="pillar right">
            <div class="pillar-top">🏰</div>
          </div>
        </div>
      </div>

      <app-owl-helper
        message="Dobrodošli nazad! Unesite vaše magične reči da otvorite kapiju čarobnog sveta igračaka."
        position="bottom-right"
      />
    </div>
  `,
  styles: [`
    @use '../../styles/variables' as *;

    .login-page {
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

    .login-card {
      width: 100%;
      max-width: 400px;
      padding: 3rem 2rem 2rem;
      background: $color-paper !important;
      border: 3px solid $color-gold;
      border-radius: 8px;
      box-shadow: $shadow-book;
      position: relative;
      z-index: 1;
    }

    .card-header {
      text-align: center;
      margin-bottom: 2rem;

      .keyhole {
        font-size: 3rem;
        margin-bottom: 1rem;
        animation: glow 2s ease-in-out infinite;
      }

      h1 {
        font-family: $font-display;
        font-size: 1.8rem;
        color: $color-burgundy;
        margin-bottom: 0.5rem;
      }

      .subtitle {
        color: $color-text-light;
        font-style: italic;
      }
    }

    @keyframes glow {
      0%, 100% { filter: drop-shadow(0 0 5px $color-gold); }
      50% { filter: drop-shadow(0 0 20px $color-gold); }
    }

    .full-width {
      width: 100%;
      margin-bottom: 1rem;
    }

    .login-button {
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

    .register-link {
      text-align: center;
      margin-top: 2rem;
      padding-top: 1.5rem;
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

    .demo-credentials {
      margin-top: 1.5rem;
      padding: 1rem;
      background: rgba($color-gold, 0.1);
      border-radius: 8px;
      text-align: center;
      font-size: 0.85rem;
      color: $color-text-light;

      p {
        margin: 0.25rem 0;
      }

      strong {
        color: $color-text;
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
export class LoginComponent {
  credentials: LoginCredentials = {
    email: '',
    password: ''
  };

  hidePassword = true;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  onLogin(): void {
    if (!this.credentials.email || !this.credentials.password) {
      return;
    }

    this.isLoading = true;

    this.authService.login(this.credentials).subscribe(result => {
      if (result.success) {
        this.snackBar.open('✨ Dobrodošli u Čarobnu Kutiju! ✨', 'Zatvori', {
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
