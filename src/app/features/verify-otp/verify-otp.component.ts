import { Component, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable } from 'rxjs';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { ApiResponse, AuthData, MessageData } from '../../core/models/auth.interface';
import { AuthService } from '../../core/services/auth.service';
import { SvgIconComponent } from '../../shared/components/svg-icon/svg-icon.component';

/** The backend allows one code every 60 seconds. */
const RESEND_SECONDS = 60;

/**
 * OTP page for BOTH flows (authService.otpFlow()):
 * - 'login'    -> POST /api/auth/otp/verify,      resend = POST /api/auth/otp/request
 * - 'register' -> POST /api/auth/register/verify, resend = POST /api/auth/register/resend
 */
@Component({
  selector: 'app-verify-otp',
  imports: [ReactiveFormsModule, RouterLink, FontAwesomeModule, TranslatePipe, SvgIconComponent],
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.css',
})
export class VerifyOtpComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  email = this.authService.otpEmail;
  flow = this.authService.otpFlow;

  isLoading = signal<boolean>(false);
  isResending = signal<boolean>(false);
  errorKey = signal<string>('');
  successKey = signal<string>('');
  secondsLeft = signal<number>(0);
  private timerId: ReturnType<typeof setInterval> | undefined;

  otpForm: FormGroup = this.fb.group({
    code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  ngOnInit(): void {
    // Nothing to verify (page refreshed or opened directly) -> back to sign in.
    if (!this.email()) {
      this.router.navigate(['/sign-in']);
      return;
    }
    // A code was just sent -> wait before allowing a resend.
    this.startCountdown();
  }

  ngOnDestroy(): void {
    clearInterval(this.timerId);
  }

  /** Page the back arrow returns to. */
  getBackRoute(): string {
    return this.flow() === 'register' ? '/register' : '/sign-in';
  }

  submitForm(): void {
    if (this.isLoading()) {
      return;
    }
    if (this.otpForm.valid) {
      const data = { email: this.email(), code: this.otpForm.value.code };
      const request: Observable<ApiResponse<AuthData>> =
        this.flow() === 'register'
          ? this.authService.verifyRegister(data)
          : this.authService.verifyOtp(data);

      this.isLoading.set(true);
      this.errorKey.set('');
      this.successKey.set('');

      request.subscribe({
        next: (res) => {
          this.isLoading.set(false);
          this.authService.saveSession(res.data);
          this.router.navigate([this.authService.getHomeRoute()]);
        },
        error: (err: HttpErrorResponse) => {
          this.isLoading.set(false);
          this.errorKey.set(this.authService.getErrorKey(err));
          this.otpForm.reset({ code: '' });
        },
      });
    } else {
      this.otpForm.markAllAsTouched();
    }
  }

  resendCode(): void {
    if (this.isResending() || this.secondsLeft() > 0) {
      return;
    }
    const data = { email: this.email() };
    const request: Observable<ApiResponse<MessageData>> =
      this.flow() === 'register'
        ? this.authService.resendRegisterCode(data)
        : this.authService.requestOtp(data);

    this.isResending.set(true);
    this.errorKey.set('');
    this.successKey.set('');

    request.subscribe({
      next: () => {
        this.isResending.set(false);
        this.successKey.set('auth.otp.resent');
        this.startCountdown();
      },
      error: (err: HttpErrorResponse) => {
        this.isResending.set(false);
        this.errorKey.set(this.authService.getErrorKey(err));
      },
    });
  }

  startCountdown(): void {
    if (!this.isBrowser) {
      return;
    }
    clearInterval(this.timerId);
    this.secondsLeft.set(RESEND_SECONDS);
    this.timerId = setInterval(() => {
      this.secondsLeft.update((s) => s - 1);
      if (this.secondsLeft() <= 0) {
        clearInterval(this.timerId);
      }
    }, 1000);
  }
}
