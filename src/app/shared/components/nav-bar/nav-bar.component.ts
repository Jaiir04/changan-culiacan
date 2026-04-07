import { Component, HostListener, Inject, Input, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MaterialModule } from '../../material.module';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { NAVBAR_BTNS, SOCIAL } from '../../data';
import { isPlatformBrowser, NgClass, TitleCasePipe } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { SubSink } from 'subsink';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule,
    RouterLink,
    NgClass,
    MatMenuModule,
    TitleCasePipe
  ],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent implements OnInit, OnDestroy{

  @Input() home: boolean = true;
  public social = SOCIAL;
  public navBarBtns = NAVBAR_BTNS;

  //to default navbar trasnparent set initial false
  public changeBgColor = signal(true);
  public currentSection = signal('');

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    //to change navbar color on scroll use this code, client request set to white
   /*  if(!this.home) {
      this.changeBgColor.update(() => true);
      return;
    }

    if (scrollPosition > 100) {
      this.changeBgColor.update(() => true);
    } else {
      this.changeBgColor.update(() => false);
    } */
  }

  private subs = new SubSink();


  constructor(
    @Inject(PLATFORM_ID) private platformId: string,
    private activateRoute: ActivatedRoute
  ) {

  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.subs.add(
        this.activateRoute.fragment.subscribe((fragment) => {
          if(!fragment) {
            this.scrollTop();
            return;
          }
          this.scrollToSection(fragment as string);
        })
      );
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  private scrollToSection(section: string) {
    this.currentSection.update(() => section);
    const element = document.getElementById(section);
    if(element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  public scrollTop() {
    window.scroll({ top: 0, behavior: 'smooth' });
  }


}
