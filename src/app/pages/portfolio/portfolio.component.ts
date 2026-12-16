import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PROJECTS, getProjectCategories } from '../../core/data/projects.data';
import { ProjectCardComponent } from '../../shared/project-card/project-card.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ProjectItem } from '../../core/models/site.models';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, RouterModule, ProjectCardComponent, RevealDirective],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit {
  projects = PROJECTS;
  categories = getProjectCategories();
  filterOptions = ['All', ...getProjectCategories()];
  activeCategory = 'All';
  filtered: ProjectItem[] = [];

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
      ? this.projects
      : this.projects.filter(p => p.category === this.activeCategory);
  }
}
