import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectItem } from '../../core/models/site.models';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="card project-card">
      <div class="project-visual">
        <i class="fa-solid fa-diagram-project"></i>
        <span class="project-category">{{ project.category }}</span>
      </div>
      <h3>{{ project.name }}</h3>
      <p>{{ project.description }}</p>
      <div class="tech-tags">
        <span *ngFor="let tech of project.technologies.slice(0, 3)">{{ tech }}</span>
      </div>
    </article>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .project-card { padding: 0; overflow: hidden; }
    .project-card h3, .project-card p, .tech-tags { padding-left: 24px; padding-right: 24px; }
    .project-visual {
      height: 160px;
      background: linear-gradient(135deg, var(--kh-black-2), #2a2a30);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      font-size: 2.6rem;
      color: var(--kh-red);
    }
    .project-category {
      position: absolute;
      top: 14px;
      left: 14px;
      background: var(--kh-red);
      color: #fff;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 5px 12px;
      border-radius: 20px;
    }
    .project-card h3 { margin-top: 20px; font-size: 1.05rem; }
    .project-card p {
      color: var(--kh-gray-600);
      font-size: 0.88rem;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 14px;
    }
    .tech-tags { display: flex; flex-wrap: wrap; gap: 6px; padding-bottom: 22px; }
    .tech-tags span {
      font-size: 0.72rem;
      font-weight: 600;
      background: var(--kh-gray-100);
      color: var(--kh-gray-800);
      padding: 4px 10px;
      border-radius: 20px;
      border: 1px solid var(--kh-gray-300);
    }
  `]
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: ProjectItem;
}
