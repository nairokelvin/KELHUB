import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { SERVICES } from '../../core/data/services.data';
import { ServiceItem } from '../../core/models/site.models';
import { RevealDirective } from '../../shared/reveal.directive';
import { SITE_INFO } from '../../core/data/site-info';

@Component({
  selector: 'app-service-details',
  standalone: true,
  imports: [CommonModule, RouterModule, RevealDirective],
  templateUrl: './service-details.component.html',
  styleUrls: ['./service-details.component.scss']
})
export class ServiceDetailsComponent implements OnInit {
  service?: ServiceItem;
  related: ServiceItem[] = [];
  whatsapp = SITE_INFO.whatsapp;
  site = SITE_INFO;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id') ?? '';
      this.service = SERVICES.find(s => s.id === id);
      if (this.service) {
        this.related = SERVICES
          .filter(s => s.category === this.service!.category && s.id !== this.service!.id)
          .slice(0, 3);
        document.title = `${this.service.title} — KEL HUB`;
      }
      window.scrollTo(0, 0);
    });
  }
}
