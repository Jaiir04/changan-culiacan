import { SOCIAL } from '../../data';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../../shared.module';
import { MaterialModule } from '../../material.module';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule,
    RouterLink
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  public year = new Date().getFullYear();
  public social = [...SOCIAL].reverse();
  public version = environment.version;
}
