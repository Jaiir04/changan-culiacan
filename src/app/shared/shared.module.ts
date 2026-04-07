import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TranslocoModule,
  ],
  exports: [
    TranslocoModule,

  ],
  providers: []
})
export class SharedModule { }
