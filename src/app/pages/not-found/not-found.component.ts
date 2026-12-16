import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="nf section-dark">
      <div class="container">
        <div class="nf-code">404</div>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist or has been moved.</p>
        <a routerLink="/" class="btn btn-primary">Back to Home</a>
      </div>
    </section>
  `,
  styles: [`
    .nf { min-height: 70vh; display: flex; align-items: center; text-align: center; }
    .nf-code {
      font-family: var(--kh-font-display);
      font-size: 6rem;
      font-weight: 800;
      color: var(--kh-red);
      line-height: 1;
      margin-bottom: 10px;
    }
    h1 { font-size: 2rem; margin-bottom: 12px; color: #fff; }
    p { color: var(--kh-gray-300); margin-bottom: 28px; }
  `]
})
export class NotFoundComponent {}
