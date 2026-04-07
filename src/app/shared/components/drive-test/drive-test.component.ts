import { lastValueFrom } from 'rxjs';
import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MatDialog } from '@angular/material/dialog';
import { CARS, SNACKBAR_DURATION } from '../../data';
import { TranslocoService } from '@jsverse/transloco';
import { MaterialModule } from '../../material.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { FormsSharedModule } from '../../forms-shared.module';
import { FormsService } from '../../../services/forms.service';
import { CustomValidators } from '../../validators/validators';
import { LoadingService } from '../../../services/loading.service';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { LowerCasePipe, NgClass, UpperCasePipe } from '@angular/common';
import { TestDriveRequest } from '../../../interfaces/register.insterface';
import { RegisterDataService } from '../../../services/register-data.service';
import { environment } from '../../../../environments/environment.development';
import { SuccessModalComponent } from '../success-modal/success-modal.component';
import { RecaptchaModule, RecaptchaFormsModule, RECAPTCHA_SETTINGS, RecaptchaSettings } from 'ng-recaptcha-2';

@Component({
  selector: 'app-drive-test',
  standalone: true,
  imports: [
    NgClass,
    RouterLink,
    SharedModule,
    LowerCasePipe,
    UpperCasePipe,
    MaterialModule,
    RecaptchaModule,
    NgxMaskDirective,
    FormsSharedModule,
    RecaptchaFormsModule,
  ],
  templateUrl: './drive-test.component.html',
  styleUrl: './drive-test.component.scss',
  providers: [
    provideNgxMask(),
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: { siteKey: environment.captchaSiteKey } as RecaptchaSettings,
    },
  ]
})
export class DriveTestComponent {

  public siteKey = environment.captchaSiteKey;
  public fb = inject(NonNullableFormBuilder);
  public formsService = inject(FormsService);
  public cars = CARS;

  public testDriveForm = this.fb.group({
    name: this.fb.control('', [Validators.required, CustomValidators.onlyLetters, Validators.minLength(2)]),
    lastName: this.fb.control('', [Validators.required, CustomValidators.onlyLetters, Validators.minLength(2)]),
    phone: this.fb.control('', [Validators.required]),
    email: this.fb.control('', [Validators.required, CustomValidators.isEmail]),
    model: this.fb.control('', [Validators.required]),
    privacy: this.fb.control('', [Validators.requiredTrue]),
    captcha: this.fb.control('', [Validators.required]),
  });

  constructor(
    private registerDataService: RegisterDataService,
    private translocoService: TranslocoService,
    private loadingService: LoadingService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) { }

  public async submit() {
    if (this.testDriveForm.invalid) {
      this.testDriveForm.markAllAsTouched();
      return;
    }

    this.loadingService.setLoading = true;

    const { email, lastName, model, name, phone } = this.testDriveForm.value;

    const body: any = {
      name: name!,
      lastName: lastName!,
      phone: phone!,
      email: email!,
      producto: model!, // 🔥 AQUÍ ESTÁ LA CLAVE
    };

    console.log('BODY FINAL:', body); // 🔥 DEBUG

    try {
      await lastValueFrom(this.registerDataService.testDriveRequest(body));

      this.loadingService.setLoading = false;
      this.testDriveForm.reset();
      this.showSuccess();

    } catch (error) {
      console.error('ERROR CRM:', error);

      this.loadingService.setLoading = false;

      const message = this.translocoService.translate('GENERAL.defaultError');

      this.snackBar.open(message, '', {
        panelClass: 'ch-snackbar-error',
        duration: SNACKBAR_DURATION
      });
    }
  }

  private showSuccess() {
    const titleBlue = this.translocoService.translate('GENERAL.contactMessageTitle');
    const title = this.translocoService.translate('GENERAL.contactMessageTitle2');
    const message = this.translocoService.translate('GENERAL.contactMessage');

    this.dialog.open(SuccessModalComponent, {
      data: { titleBlue, title, message },
      width: '95vw',
      maxWidth: '589px',
      height: 'auto',
      minHeight: '387px',
      panelClass: ['ch-success-dialog']
    });
  }
}