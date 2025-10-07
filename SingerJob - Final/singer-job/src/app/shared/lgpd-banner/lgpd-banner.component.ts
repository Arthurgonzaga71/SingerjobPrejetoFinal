import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lgpd-banner',
  templateUrl: './lgpd-banner.component.html',
  styleUrls: ['./lgpd-banner.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class LgpdBannerComponent {
  show = true;
  accept() { this.show = false; }
}
