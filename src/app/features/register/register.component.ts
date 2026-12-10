import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { RegisterRequest } from '../../core/models/auth.interface';
import { FUTURE_ROUTES } from '../../core/models/nav-link.interface';
import { AuthService } from '../../core/services/auth.service';
import { SvgIconComponent } from '../../shared/components/svg-icon/svg-icon.component';

/** Register a company + its admin (POST /api/auth/register), then verify the email code. */
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, FontAwesomeModule, TranslatePipe, SvgIconComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  termsRoute = FUTURE_ROUTES.terms;
  privacyRoute = FUTURE_ROUTES.privacy;

  isLoading = signal<boolean>(false);
  errorKey = signal<string>('');

  registerForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email]],
    companyName: ['', [Validators.required, Validators.maxLength(160)]],
    acceptTerms: [false, Validators.requiredTrue],
  });

  submitForm(): void {
    if (this.isLoading()) {
      return;
    }
    if (this.registerForm.valid) {
      // acceptTerms is only checked in the form, the API does not receive it.
      const data: RegisterRequest = {
        fullName: this.registerForm.value.fullName.trim(),
        email: this.registerForm.value.email.trim(),
        companyName: this.registerForm.value.companyName.trim(),
      };
      this.isLoading.set(true);
      this.errorKey.set('');

      this.authService.register(data).subscribe({
        next: () => {
          this.isLoading.set(false);
          this.authService.keepSignedIn.set(true);
          this.authService.startOtp(data.email, 'register');
          this.router.navigate(['/verify']);
        },
        error: (err: HttpErrorResponse) => {
          this.isLoading.set(false);
          this.errorKey.set(this.authService.getErrorKey(err));
        },
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  /**
   * 409 "registered but not verified yet": the API says to use /api/auth/register/resend.
   * Sends a new code for the pending registration and opens the OTP page.
   */
  resendCode(): void {
    if (this.isLoading()) {
      return;
    }
    const email: string = this.registerForm.value.email.trim();
    this.isLoading.set(true);
    this.errorKey.set('');

    this.authService.resendRegisterCode({ email }).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.authService.keepSignedIn.set(true);
        this.authService.startOtp(email, 'register');
        this.router.navigate(['/verify']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.errorKey.set(this.authService.getErrorKey(err));
      },
    });
  }
}
