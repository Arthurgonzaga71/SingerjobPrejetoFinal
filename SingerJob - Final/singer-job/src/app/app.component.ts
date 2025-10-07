import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { LgpdBannerComponent } from './shared/lgpd-banner/lgpd-banner.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, LgpdBannerComponent]
})
export class AppComponent {
  title = 'Singer Job';
}
