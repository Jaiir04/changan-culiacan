import { AbstractControl } from '@angular/forms';

/* REGEX */
export const EMAIL_REGEX = /^(([^<>()\[\]\\.,;:\s@']+(\.[^<>()\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
export const PHONE_REGEX = /(^[0-9]{5}[0-9]{5})$/;
export const LETTERS_REGEX = /[^a-zA-ZáéíóúÁÉÍÚÓñÑüÜ\s]+/;
export const ALPHANUMERIC_REGEX = /^[A-Za-z0-9]+$/;
/* REGEX */

export class CustomValidators {

  static isEmail(control: AbstractControl) {
    const value = control.value as string;
    const valid = EMAIL_REGEX.test(value);
    if (!valid) {
      return { emailInvalid: true };
    }
    return null;
  }

  static onlyLetters(control: AbstractControl) {
    const value = control.value as string;
    if(!value){return null;}
    if (LETTERS_REGEX.test(value)) {
      return { lettersInvalid: true };
    } else if (/\d/.test(value)) {
      return { lettersInvalid: true };
    }
    return null;
  }


  static matchPasswords(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    if (password !== confirmPassword) {
      return { matchpassword: true };
    }
    return null;
  }

  static matchEmail(control: AbstractControl) {
    const email = control.get('email')?.value;
    const confirmEmail = control.get('confirmEmail')?.value;
    if (email !== confirmEmail) {
      control.get('confirmEmail')?.setErrors({ matchemail: true });
      return { matchemail: true };
    }
    control.get('confirmEmail')?.setErrors(null);
    return null;
  }


  

}
