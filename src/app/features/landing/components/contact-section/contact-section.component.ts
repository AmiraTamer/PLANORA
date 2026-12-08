import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../../../core/models/heading.interface';
import { ContactService } from '../../../../core/services/contact.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { SvgIconComponent } from '../../../../shared/components/svg-icon/svg-icon.component';
import { CONTACT_INFO, INQUIRY_TYPES } from '../../data/landing.content';
import { ContactRequest, InquiryType } from '../../models/contact-request.interface';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const DEFAULT_INQUIRY_TYPE: InquiryType = 'demo';

@Component({
  selector: 'app-contact-section',
  imports: [
    ReactiveFormsModule,
    FontAwesomeModule,
    TranslatePipe,
    SectionHeadingComponent,
    SvgIconComponent,
  ],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.css',
  host: { class: 'block' },
})
export class ContactSectionComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);

  contactInfo = CONTACT_INFO;
  inquiryTypes = INQUIRY_TYPES;
  title: HeadingKeys = {
    before: 'contact.titleBefore',
    highlight: 'contact.titleHighlight',
    after: 'contact.titleAfter',
  };

  submitState = signal<SubmitState>('idle');
  /** True when the last success came from the temporary mock (shown to the user). */
  wasMock = signal<boolean>(false);

  contactForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(160)]],
    company: ['', [Validators.required, Validators.maxLength(160)]],
    inquiryType: [DEFAULT_INQUIRY_TYPE, Validators.required],
    subject: ['', [Validators.required, Validators.maxLength(160)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
  });

  submitForm(): void {
    if (this.contactForm.valid) {
      this.submitState.set('submitting');
      this.contactService.sendMessage(this.contactForm.value as ContactRequest).subscribe({
        next: (res) => {
          this.wasMock.set(res.mock);
          this.submitState.set('success');
          this.contactForm.reset({
            fullName: '',
            email: '',
            company: '',
            inquiryType: DEFAULT_INQUIRY_TYPE,
            subject: '',
            message: '',
          });
        },
        error: () => {
          this.submitState.set('error');
        },
      });
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
