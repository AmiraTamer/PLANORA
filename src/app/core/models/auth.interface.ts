/**
 * Auth API types — taken from the backend contract (docs/openapi.json, Planora API 0.1.0).
 * All responses use the JSend shape: { status, data }.
 */

/** User roles (backend AUTH.md). The OpenAPI spec types `role` as a plain string. */
export type UserRole = 'SYSTEM_ADMIN' | 'COMPANY_ADMIN' | 'BRANCH_MANAGER' | 'EMPLOYEE';

/** Which flow the OTP page is verifying: sign in (otp/verify) or register (register/verify). */
export type OtpFlow = 'login' | 'register';

export interface ApiResponse<T> {
  status: 'SUCCESS' | 'FAIL' | 'ERROR';
  data: T;
}

/** POST /api/auth/register */
export interface RegisterRequest {
  companyName: string;
  fullName: string;
  email: string;
}

/** POST /api/auth/otp/request and /api/auth/register/resend */
export interface EmailRequest {
  email: string;
}

/** POST /api/auth/otp/verify and /api/auth/register/verify — code is 6 digits, sent as a string. */
export interface VerifyCodeRequest {
  email: string;
  code: string;
}

export interface MessageData {
  message: string;
}

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  /** null for users that do not belong to a company (otp/verify allows null). */
  companyId: number | null;
}

/** `data` of a successful verify response. */
export interface AuthData {
  token: string;
  user: AuthUser;
}
