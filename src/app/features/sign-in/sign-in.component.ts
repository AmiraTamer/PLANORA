import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { AuthService } from '../../core/services/auth.service';
import { SvgIconComponent } from '../../shared/components/svg-icon/svg-icon.component';

/** Step 1 of signing in: ask for a login code (POST /api/auth/otp/request). */
@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule, RouterLink, FontAwesomeModule, TranslatePipe, SvgIconComponent],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css',
})
export class SignInComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isLoading = signal<boolean>(false);
  errorKey = signal<string>('');

  signInForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    keepSignedIn: [false],
  });

  submitForm(): void {
    if (this.isLoading()) {
      return;
    }
    if (this.signInForm.valid) {
      const email: string = this.signInForm.value.email.trim();
      this.isLoading.set(true);
      this.errorKey.set('');

      this.authService.requestOtp({ email }).subscribe({
        next: () => {
          this.isLoading.set(false);
          this.authService.keepSignedIn.set(this.signInForm.value.keepSignedIn);
          this.authService.startOtp(email, 'login');
          this.router.navigate(['/verify']);
        },
        error: (err: HttpErrorResponse) => {
          this.isLoading.set(false);
          this.errorKey.set(this.authService.getErrorKey(err));
        },
      });
    } else {
      this.signInForm.markAllAsTouched();
    }
  }
}
