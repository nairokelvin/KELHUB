import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ServiceItem } from '../../core/models/site.models';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <article class="card service-card">
      <div class="card-icon"><i [class]="service.icon"></i></div>
      <h3>{{ service.title }}</h3>
      <p>{{ service.shortDescription }}</p>
      <a [routerLink]="['/services', service.id]" class="card-link">
        Learn more <i class="fa-solid fa-arrow-right"></i>
      </a>
    </article>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .service-card { transition: all .3s ease; }
  `]
})
export class ServiceCardComponent {
  @Input({ required: true }) service!: ServiceItem;
}
