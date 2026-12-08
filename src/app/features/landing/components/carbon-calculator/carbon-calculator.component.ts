import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../../../core/models/heading.interface';
import { FUTURE_ROUTES } from '../../../../core/models/nav-link.interface';
import { CarbonEstimateService } from '../../../../core/services/carbon-estimate.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { CarbonEstimate, FuelType } from '../../models/carbon-estimate.interface';

const MAX_VALUE = 10_000_000;

/** Quick, ILLUSTRATIVE Scope 1 + 2 estimate (see CarbonEstimateService). Updates live. */
@Component({
  selector: 'app-carbon-calculator',
  imports: [
    ReactiveFormsModule,
    DecimalPipe,
    RouterLink,
    FontAwesomeModule,
    TranslatePipe,
    SectionHeadingComponent,
  ],
  templateUrl: './carbon-calculator.component.html',
  styleUrl: './carbon-calculator.component.css',
  host: { class: 'block' },
})
export class CarbonCalculatorComponent {
  private readonly fb = inject(FormBuilder);
  private readonly carbonEstimateService = inject(CarbonEstimateService);

  registerRoute = FUTURE_ROUTES.register;
  fuelTypes: readonly FuelType[] = ['diesel', 'gasoline'];
  title: HeadingKeys = {
    before: 'calculator.titleBefore',
    highlight: 'calculator.titleHighlight',
    after: 'calculator.titleAfter',
  };

  // Default values from the Figma design (4500 kWh, 650 L diesel).
  form: FormGroup = this.fb.group({
    electricityKwh: [4500, [Validators.required, Validators.min(0), Validators.max(MAX_VALUE)]],
    fuelLiters: [650, [Validators.required, Validators.min(0), Validators.max(MAX_VALUE)]],
    fuelType: ['diesel', Validators.required],
  });

  private readonly formValue = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });
  private readonly formStatus = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });

  /** Last valid estimate (keeps showing while the user fixes an invalid field). */
  private lastEstimate: CarbonEstimate | null = null;

  estimate = computed<CarbonEstimate>(() => {
    const value = this.formValue();
    if (
      this.formStatus() === 'VALID' &&
      value.electricityKwh != null &&
      value.fuelLiters != null &&
      value.fuelType
    ) {
      this.lastEstimate = this.carbonEstimateService.estimate({
        electricityKwh: Number(value.electricityKwh),
        fuelLiters: Number(value.fuelLiters),
        fuelType: value.fuelType as FuelType,
      });
    }
    return (
      this.lastEstimate ??
      this.carbonEstimateService.estimate({ electricityKwh: 0, fuelLiters: 0, fuelType: 'diesel' })
    );
  });
}
