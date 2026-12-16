import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

interface PageMeta {
  title: string;
  description: string;
}

const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'KEL HUB — Incredible Talents for Your Needs | ICT Company',
    description: 'KEL HUB is an ICT company providing software development, networking, cybersecurity, cloud solutions, CCTV systems and ICT consultancy. Incredible talents for your needs.'
  },
  '/about': {
    title: 'About Us — KEL HUB | Our Story, Vision & Values',
    description: 'Learn about KEL HUB — our background, vision, mission, core values and why organizations trust us for their ICT needs.'
  },
  '/services': {
    title: 'ICT Services — KEL HUB | Software, Networking, Security & More',
    description: 'Explore all KEL HUB ICT services: software development, networking, hardware, cybersecurity, consultancy, cloud solutions and CCTV systems.'
  },
  '/products': {
    title: 'Products & Solutions — KEL HUB',
    description: 'Discover KEL HUB software products and technology solutions — ERP, POS, attendance systems, networking equipment, security systems and more.'
  },
  '/portfolio': {
    title: 'Portfolio & Projects — KEL HUB',
    description: 'See completed and ongoing KEL HUB projects: network rollouts, software systems, CCTV installations, ERP implementations and more.'
  },
  '/contact': {
    title: 'Contact Us — KEL HUB | Get a Quote',
    description: 'Contact KEL HUB for ICT services, products and solutions. Reach us by phone, email, WhatsApp or visit our office in Dodoma.'
  }
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private router = inject(Router);

  init(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.applyMeta(e.urlAfterRedirects.split('?')[0]));
  }

  applyMeta(path: string): void {
    const meta = PAGE_META[path] ?? {
      title: 'KEL HUB — Incredible Talents for Your Needs',
      description: 'KEL HUB — professional ICT services and solutions. Incredible talents for your needs.'
    };
    this.title.setTitle(meta.title);
    this.meta.updateTag({ name: 'description', content: meta.description });
    this.meta.updateTag({ property: 'og:title', content: meta.title });
    this.meta.updateTag({ property: 'og:description', content: meta.description });
    this.meta.updateTag({ property: 'og:url', content: `${location.origin}${path}` });
  }
}
