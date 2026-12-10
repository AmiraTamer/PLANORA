import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { authInterceptor } from '../interceptors/auth-interceptor';
import { AuthService } from './auth.service';

/** Fake JWT with the given `exp` (seconds). The signature is not checked by the frontend. */
function fakeToken(exp: number): string {
  const part = (o: object): string => btoa(JSON.stringify(o)).replace(/=+$/, '');
  return `${part({ alg: 'HS256' })}.${part({ sub: 1, role: 'COMPANY_ADMIN', exp })}.sig`;
}

describe('AuthService', () => {
  let authService: AuthService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    authService = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('calls the documented endpoints', () => {
    authService.requestOtp({ email: 'a@b.com' }).subscribe();
    authService.verifyOtp({ email: 'a@b.com', code: '004217' }).subscribe();
    authService.register({ companyName: 'C', fullName: 'F', email: 'a@b.com' }).subscribe();
    authService.verifyRegister({ email: 'a@b.com', code: '004217' }).subscribe();
    authService.resendRegisterCode({ email: 'a@b.com' }).subscribe();

    for (const path of [
      '/auth/otp/request',
      '/auth/otp/verify',
      '/auth/register',
      '/auth/register/verify',
      '/auth/register/resend',
    ]) {
      const req = httpTesting.expectOne(environment.baseUrl + path);
      expect(req.request.method).toBe('POST');
      req.flush({ status: 'SUCCESS', data: { message: 'ok' } });
    }
  });

  it('saves the session and sends the Bearer token', () => {
    const token = fakeToken(Math.floor(Date.now() / 1000) + 3600);
    authService.keepSignedIn.set(true);
    authService.saveSession({
      token,
      user: { id: 1, fullName: 'A', email: 'a@b.com', role: 'COMPANY_ADMIN', companyId: 1 },
    });

    expect(authService.isLogged()).toBe(true);
    expect(authService.getHomeRoute()).toBe('/company-admin');

    authService.requestOtp({ email: 'a@b.com' }).subscribe();
    const req = httpTesting.expectOne(environment.baseUrl + '/auth/otp/request');
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${token}`);
    req.flush({});
  });

  it('drops an expired token', () => {
    localStorage.setItem('planora.token', fakeToken(Math.floor(Date.now() / 1000) - 10));
    expect(authService.getToken()).toBeNull();
  });

  it('maps API errors to translation keys', () => {
    const error = (status: number, data?: unknown): HttpErrorResponse =>
      new HttpErrorResponse({ status, error: { status: 'FAIL', data } });

    expect(authService.getErrorKey(error(0))).toBe('auth.errors.network');
    expect(authService.getErrorKey(error(400, { code: 'Code is invalid or has expired' }))).toBe(
      'auth.errors.invalidCode',
    );
    expect(authService.getErrorKey(error(400, { email: 'A valid email is required' }))).toBe(
      'auth.errors.invalidEmail',
    );
    expect(authService.getErrorKey(error(409, 'Email already registered'))).toBe(
      'auth.errors.emailExists',
    );
    // Real backend shape (Postman): data is an object keyed by field.
    expect(
      authService.getErrorKey(
        error(409, {
          email: 'This email is registered but not verified yet. Use /api/auth/register/resend',
        }),
      ),
    ).toBe('auth.errors.notVerified');
    expect(
      authService.getErrorKey(
        error(400, {
          companyName: 'Company name is required',
          fullName: 'Full name is required',
          email: 'Email is required',
        }),
      ),
    ).toBe('auth.errors.invalidInput');
    expect(authService.getErrorKey(error(429, { code: 'Too many attempts.' }))).toBe(
      'auth.errors.tooManyAttempts',
    );
    expect(authService.getErrorKey(error(500))).toBe('auth.errors.generic');
  });
});
