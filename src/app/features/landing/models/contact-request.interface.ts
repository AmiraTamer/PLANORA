export type InquiryType = 'demo' | 'general' | 'partnership' | 'support' | 'consultant';

/** Payload of the landing contact form. The backend contract is not defined yet. */
export interface ContactRequest {
  fullName: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  subject: string;
  message: string;
}

export interface ContactResponse {
  /** True when the request was handled by the temporary mock, not a real backend. */
  mock: boolean;
}
