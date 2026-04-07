import { RouterLink } from '@angular/router';
import { SNACKBAR_DURATION } from '../../data';
import { PixelService } from 'ngx-pixel-eventid';
import { Component, inject } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MatDialog } from '@angular/material/dialog';
import { TranslocoService } from '@jsverse/transloco';
import { MaterialModule } from '../../material.module';
import { LowerCasePipe, NgClass } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { FormsSharedModule } from '../../forms-shared.module';
import { FormsService } from '../../../services/forms.service';
import { CustomValidators } from '../../validators/validators';
import { LoadingService } from '../../../services/loading.service';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { ContactUsBody } from '../../../interfaces/register.insterface';
import { RegisterDataService } from '../../../services/register-data.service';
import { environment } from '../../../../environments/environment.development';
import { SuccessModalComponent } from '../success-modal/success-modal.component';
import { RECAPTCHA_SETTINGS, RecaptchaFormsModule, RecaptchaModule, RecaptchaSettings } from 'ng-recaptcha-2';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule,
    FormsSharedModule,
    LowerCasePipe,
    NgClass,
    NgxMaskDirective,
    RouterLink,
    RecaptchaModule,
    RecaptchaFormsModule,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  providers: [
    provideNgxMask(),
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: { siteKey: environment.captchaSiteKey } as RecaptchaSettings,
    }
  ]
})
export class ContactComponent {
  private fb = inject(NonNullableFormBuilder);
  public formsService = inject(FormsService);
  public contactForm = this.fb.group({
    name: this.fb.control('', [Validators.required, CustomValidators.onlyLetters, Validators.minLength(2)]),
    lastName: this.fb.control('', [Validators.required, CustomValidators.onlyLetters, Validators.minLength(2)]),
    phone: this.fb.control('', [Validators.required]),
    email: this.fb.control('', [Validators.required, CustomValidators.isEmail]),
    message: this.fb.control('', [Validators.required]),
    privacy: this.fb.control(false, [Validators.requiredTrue]),
    captcha: this.fb.control('', [Validators.required]),
  });

  public siteKey = environment.captchaSiteKey;

  constructor(
    private registerDataService: RegisterDataService,
    private translocoService: TranslocoService,
    private loadingService: LoadingService,
    private snackBar: MatSnackBar,
    // private pixel: PixelService, DISABLE FOR THE MOMENT
    private dialog: MatDialog,
  ) { }

public submit() {
  console.log("🚀 SUBMIT CLICK");

  // 🔥 AQUÍ VA LO QUE ME PREGUNTASTE
  if (this.contactForm.invalid) {
    console.log("❌ INVALIDO:", this.contactForm.value);
    this.contactForm.markAllAsTouched();
    return;
  }

  // 👇 lo demás ya sigue normal
  this.loadingService.setLoading = true;

  const { email, lastName, message, name, phone } = this.contactForm.value;

  const body: ContactUsBody = {
    email: email!,
    message: message!,
    name: name!,
    phone: phone!,
    surnames: lastName!
  };

  this.registerDataService.contactUs(body).subscribe({
    next: () => {
      this.loadingService.setLoading = false;
      this.contactForm.reset();
      this.showSuccess();
    },
    error: () => {
      this.loadingService.setLoading = false;
    }
  });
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
    })
  }
}

