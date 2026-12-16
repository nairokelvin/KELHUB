import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PRODUCTS, getProductCategories } from '../../core/data/products.data';
import { ProductItem } from '../../core/models/site.models';
import { RevealDirective } from '../../shared/reveal.directive';
import { SITE_INFO } from '../../core/data/site-info';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, RevealDirective],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products = PRODUCTS;
  categories = getProductCategories();
  filterOptions = ['All', ...getProductCategories()];
  activeCategory = 'All';
  filtered: ProductItem[] = [];
  site = SITE_INFO;

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.updateFiltered();
  }

  selectCategory(cat: string): void {
    this.activeCategory = cat;
    this.updateFiltered();
  }

  private updateFiltered(): void {
    this.filtered = this.activeCategory === 'All'
      ? this.products
      : this.products.filter(p => p.category === this.activeCategory);
  }

  waMessage(product: ProductItem): string {
    return encodeURIComponent(`Hello KEL HUB, I am interested in ${product.name}`);
  }
}
