import { Component, Inject } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LottieComponent, AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'app-success-modal',
  standalone: true,
  imports: [
    MaterialModule,
    LottieComponent
  ],
  templateUrl: './success-modal.component.html',
  styleUrl: './success-modal.component.scss'
})
export class SuccessModalComponent {

  public options: AnimationOptions = {
    path: '/assets/animations/success.json',
    loop: true,
    
  };

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: {
      titleBlue: string, title: string,
      message: string
    },
    private dialogRef: MatDialogRef<SuccessModalComponent>,
  ) {

  }

  public close() {
    this.dialogRef.close();
  }


}
