import { Component, inject } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { AuthService } from '../../core/services/auth.service';

/**
 * TEMPORARY placeholder for the role dashboards (designed in Figma, not built yet).
 * It only proves that sign-in, the role redirect and the guards work.
 * TODO: replace with the real dashboard of each role.
 */
@Component({
  selector: 'app-dashboard',
  imports: [TranslatePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  readonly authService = inject(AuthService);

  signOut(): void {
    this.authService.signOut();
  }
}
