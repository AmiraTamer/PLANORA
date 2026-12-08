import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { SvgIcon } from '../../../../shared/components/svg-icon/svg-icon';
import { CONTACT_INFO, INQUIRY_TYPES } from '../../data/landing.content';
import { InquiryType } from '../../models/contact-request.model';
import { ContactService } from '../../services/contact.service';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';
type ContactField = 'fullName' | 'email' | 'company' | 'subject' | 'message';

@Component({
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule, FontAwesomeModule, TranslatePipe, SectionHeading, SvgIcon],
  templateUrl: './contact-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ContactSection {
  private readonly contact = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly info = CONTACT_INFO;
  protected readonly inquiryTypes = INQUIRY_TYPES;
  protected readonly title = { before: 'contact.titleBefore', highlight: 'contact.titleHighlight', after: 'contact.titleAfter' };

  protected readonly state = signal<SubmitState>('idle');
  /** True when the last success came from the temporary mock (shown to the user). */
  protected readonly wasMock = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    fullName: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(160)]],
    company: ['', [Validators.required, Validators.maxLength(160)]],
    inquiryType: ['demo' as InquiryType, Validators.required],
    subject: ['', [Validators.required, Validators.maxLength(160)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
  });

  protected errorKey(field: ContactField): string | null {
    const c = this.form.controls[field];
    if (!c.invalid || !(c.dirty || c.touched)) {
      return null;
    }
    if (c.hasError('required')) return 'common.required';
    if (c.hasError('email')) return 'contact.form.errorEmail';
    if (c.hasError('minlength')) return 'contact.form.errorMinLength';
    return 'common.required';
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.state.set('submitting');
    this.contact
      .send(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.wasMock.set(res.mock);
          this.state.set('success');
          this.form.reset();
        },
        error: () => this.state.set('error'),
      });
  }
}
