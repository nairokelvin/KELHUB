import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SERVICES, getServiceCategories } from '../../core/data/services.data';
import { ServiceCardComponent } from '../../shared/service-card/service-card.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ServiceItem } from '../../core/models/site.models';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, ServiceCardComponent, RevealDirective],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  services = SERVICES;
  categories = getServiceCategories();
  filterOptions = ['All', ...getServiceCategories()];
  activeCategory = 'All';
  grouped: { category: string; items: ServiceItem[] }[] = [];

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.updateGrouped();
  }

  selectCategory(cat: string): void {
    this.activeCategory = cat;
    this.updateGrouped();
  }

  private updateGrouped(): void {
    this.grouped = this.categories
      .map(category => ({
        category,
        items: this.services.filter(s => s.category === category)
      }))
      .filter(g => this.activeCategory === 'All' || g.category === this.activeCategory);
  }
}
