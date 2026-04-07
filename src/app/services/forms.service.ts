import { Injectable } from '@angular/core';
import { AbstractControl, FormArray, FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormsService {

  constructor() { }


  public invalidField(field: string, form: FormGroup): boolean {
    return (
      form.get(field)!.invalid && form.get(field)!.touched
    );
  }

  //validate only one error by priority
  public fieldError(field: string, form: FormGroup | AbstractControl): string {
    const errors = form.get(field)?.errors;
    if(!errors) {
      return '';
    }

    return (
      Object.keys(errors)[0]
    );
  }

  public clearValidator(field: string, form: FormGroup){
    form?.get(field)?.clearValidators();
    form?.get(field)?.updateValueAndValidity();
  }

}
