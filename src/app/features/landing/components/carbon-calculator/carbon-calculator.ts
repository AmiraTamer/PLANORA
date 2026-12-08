import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { FUTURE_ROUTES } from '../../../../shared/models/nav-link.model';
import { CarbonEstimate, FuelType } from '../../models/carbon-estimate.model';
import { CarbonEstimateService } from '../../services/carbon-estimate.service';

const MAX_VALUE = 10_000_000;

/** Quick, ILLUSTRATIVE Scope 1 + 2 estimate (see CarbonEstimateService). Updates live. */
@Component({
  selector: 'app-carbon-calculator',
  imports: [ReactiveFormsModule, DecimalPipe, RouterLink, FontAwesomeModule, TranslatePipe, SectionHeading],
  templateUrl: './carbon-calculator.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class CarbonCalculator {
  private readonly estimator = inject(CarbonEstimateService);

  protected readonly register = FUTURE_ROUTES.register;
  protected readonly fuelTypes: readonly FuelType[] = ['diesel', 'gasoline'];
  protected readonly title = {
    before: 'calculator.titleBefore',
    highlight: 'calculator.titleHighlight',
    after: 'calculator.titleAfter',
  };

  // Default values from the Figma design (4500 kWh, 650 L diesel).
  protected readonly form = inject(NonNullableFormBuilder).group({
    electricityKwh: [4500, [Validators.required, Validators.min(0), Validators.max(MAX_VALUE)]],
    fuelLiters: [650, [Validators.required, Validators.min(0), Validators.max(MAX_VALUE)]],
    fuelType: ['diesel' as FuelType, Validators.required],
  });

  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
  private readonly status = toSignal(this.form.statusChanges, { initialValue: this.form.status });

  /** Last valid estimate (keeps showing while the user fixes an invalid field). */
  private lastEstimate: CarbonEstimate | null = null;
  protected readonly estimate = computed<CarbonEstimate>(() => {
    const v = this.value();
    if (this.status() === 'VALID' && v.electricityKwh != null && v.fuelLiters != null && v.fuelType) {
      this.lastEstimate = this.estimator.estimate({
        electricityKwh: Number(v.electricityKwh),
        fuelLiters: Number(v.fuelLiters),
        fuelType: v.fuelType,
      });
    }
    return this.lastEstimate ?? this.estimator.estimate({ electricityKwh: 0, fuelLiters: 0, fuelType: 'diesel' });
  });

  protected errorKey(control: 'electricityKwh' | 'fuelLiters'): string | null {
    const c = this.form.controls[control];
    if (!c.invalid || !(c.dirty || c.touched)) {
      return null;
    }
    if (c.hasError('required')) return 'common.required';
    if (c.hasError('min')) return 'calculator.errorMin';
    if (c.hasError('max')) return 'calculator.errorMax';
    return null;
  }
}
