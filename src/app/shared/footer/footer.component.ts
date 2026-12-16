import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NAV_LINKS, SERVICES_LINKS, SITE_INFO } from '../../core/data/footer-links';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  site = SITE_INFO;
  nav = NAV_LINKS;
  serviceLinks = SERVICES_LINKS;
  year = new Date().getFullYear();
}
