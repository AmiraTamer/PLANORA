import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  AuthData,
  AuthUser,
  EmailRequest,
  MessageData,
  OtpFlow,
  RegisterRequest,
  UserRole,
  VerifyCodeRequest,
} from '../models/auth.interface';

/** Storage keys (same `planora.` prefix as the language / theme keys). */
const TOKEN_KEY = 'planora.token';
const USER_KEY = 'planora.user';

/**
 * Where each role lands after signing in.
 * TODO: confirm the dashboard paths with Amira (the dashboards are designed but not built yet).
 */
export const ROLE_HOME_ROUTES: Record<UserRole, string> = {
  SYSTEM_ADMIN: '/system-admin',
  COMPANY_ADMIN: '/company-admin',
  BRANCH_MANAGER: '/branch-manager',
  EMPLOYEE: '/employee',
};

/**
 * Passwordless auth (email + 6-digit code).
 * - Sign in:  requestOtp()  -> verifyOtp()
 * - Register: register()    -> verifyRegister()   (resendRegisterCode() to get a new code)
 * The token is kept in localStorage ("keep me signed in") or sessionStorage (this tab only).
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  currentUser = signal<AuthUser | null>(this.readSavedUser());
  isLogged = computed<boolean>(() => this.currentUser() !== null);

  /** The email + flow the OTP page is verifying (set by the sign-in / register pages). */
  otpEmail = signal<string>('');
  otpFlow = signal<OtpFlow>('login');
  keepSignedIn = signal<boolean>(true);

  // ---------- API calls ----------

  register(data: RegisterRequest): Observable<ApiResponse<MessageData>> {
    return this.httpClient.post<ApiResponse<MessageData>>(
      environment.baseUrl + '/auth/register',
      data,
    );
  }

  verifyRegister(data: VerifyCodeRequest): Observable<ApiResponse<AuthData>> {
    return this.httpClient.post<ApiResponse<AuthData>>(
      environment.baseUrl + '/auth/register/verify',
      data,
    );
  }

  resendRegisterCode(data: EmailRequest): Observable<ApiResponse<MessageData>> {
    return this.httpClient.post<ApiResponse<MessageData>>(
      environment.baseUrl + '/auth/register/resend',
      data,
    );
  }

  requestOtp(data: EmailRequest): Observable<ApiResponse<MessageData>> {
    return this.httpClient.post<ApiResponse<MessageData>>(
      environment.baseUrl + '/auth/otp/request',
      data,
    );
  }

  verifyOtp(data: VerifyCodeRequest): Observable<ApiResponse<AuthData>> {
    return this.httpClient.post<ApiResponse<AuthData>>(
      environment.baseUrl + '/auth/otp/verify',
      data,
    );
  }

  // ---------- OTP page helpers ----------

  /** Called by the sign-in / register page before navigating to the OTP page. */
  startOtp(email: string, flow: OtpFlow): void {
    this.otpEmail.set(email);
    this.otpFlow.set(flow);
  }

  // ---------- session ----------

  /** Save the token + user returned by a verify endpoint and update the auth state. */
  saveSession(data: AuthData): void {
    if (this.isBrowser) {
      const storage = this.keepSignedIn() ? localStorage : sessionStorage;
      storage.setItem(TOKEN_KEY, data.token);
      storage.setItem(USER_KEY, JSON.stringify(data.user));
    }
    this.currentUser.set(data.user);
    this.otpEmail.set('');
  }

  /** The saved token, or null when it is missing or expired. */
  getToken(): string | null {
    if (!this.isBrowser) {
      return null;
    }
    const token = localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
    if (token && isTokenExpired(token)) {
      this.clearSession();
      return null;
    }
    return token;
  }

  /** Page the user should see after signing in, based on the role returned by the API. */
  getHomeRoute(): string {
    const role = this.currentUser()?.role;
    return role ? (ROLE_HOME_ROUTES[role] ?? '/') : '/';
  }

  signOut(): void {
    this.clearSession();
    this.router.navigate(['/sign-in']);
  }

  /**
   * Translation key for an auth API error.
   * `data` is either a string or an object of field -> message (docs/openapi.json + the
   * tested Postman responses), e.g. { "code": "Code is invalid or has expired" }.
   * 400 -> invalid input / invalid or expired code, 409 -> already registered
   * (or registered but not verified yet), 429 -> too many attempts, 0 -> no connection.
   */
  getErrorKey(err: HttpErrorResponse): string {
    const data: unknown = err.error?.data;
    const fields: Record<string, string> =
      data && typeof data === 'object' ? (data as Record<string, string>) : {};
    const message: string = typeof data === 'string' ? data : Object.values(fields).join(' ');

    switch (err.status) {
      case 0:
        return 'auth.errors.network';
      case 400:
        if ('code' in fields) {
          return 'auth.errors.invalidCode';
        }
        if ('email' in fields && Object.keys(fields).length === 1) {
          return 'auth.errors.invalidEmail';
        }
        return 'auth.errors.invalidInput';
      case 409:
        if (message.toLowerCase().includes('not verified')) {
          return 'auth.errors.notVerified';
        }
        return 'auth.errors.emailExists';
      case 429:
        return 'auth.errors.tooManyAttempts';
      default:
        return 'auth.errors.generic';
    }
  }

  private clearSession(): void {
    if (this.isBrowser) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(USER_KEY);
    }
    this.currentUser.set(null);
  }

  private readSavedUser(): AuthUser | null {
    if (!this.isBrowser) {
      return null;
    }
    const token = localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
    const user = localStorage.getItem(USER_KEY) ?? sessionStorage.getItem(USER_KEY);
    if (!token || !user || isTokenExpired(token)) {
      return null;
    }
    try {
      return JSON.parse(user) as AuthUser;
    } catch {
      return null;
    }
  }
}

/**
 * Reads `exp` from the JWT payload (no signature check — the backend does that).
 * A token that cannot be read counts as expired.
 */
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' && payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}
