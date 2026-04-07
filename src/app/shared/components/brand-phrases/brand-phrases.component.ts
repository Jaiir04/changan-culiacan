import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SharedModule } from '../../shared.module';

@Component({
  selector: 'app-brand-phrases',
  standalone: true,
  imports: [
    SharedModule
  ],
  templateUrl: './brand-phrases.component.html',
  styleUrl: './brand-phrases.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BrandPhrasesComponent {

}
