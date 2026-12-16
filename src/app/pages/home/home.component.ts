import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SERVICES } from '../../core/data/services.data';
import { PROJECTS } from '../../core/data/projects.data';
import { PRODUCTS } from '../../core/data/products.data';
import { SITE_INFO } from '../../core/data/site-info';
import { ServiceCardComponent } from '../../shared/service-card/service-card.component';
import { ProjectCardComponent } from '../../shared/project-card/project-card.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ServiceItem } from '../../core/models/site.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ServiceCardComponent, ProjectCardComponent, RevealDirective],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  site = SITE_INFO;
  featuredServices: ServiceItem[] = SERVICES.slice(0, 6);
  categories = [
    { name: 'Software Development', icon: 'fa-solid fa-code', desc: 'Web, mobile, desktop and enterprise software.' },
    { name: 'Networking & Infrastructure', icon: 'fa-solid fa-network-wired', desc: 'Network design, installation and maintenance.' },
    { name: 'Hardware & Maintenance', icon: 'fa-solid fa-laptop', desc: 'Computers, printers and hardware support.' },
    { name: 'Cybersecurity', icon: 'fa-solid fa-shield-halved', desc: 'Security assessments, data protection and training.' },
    { name: 'Consultancy & Support', icon: 'fa-solid fa-headset', desc: 'ICT consulting, projects and technical support.' },
    { name: 'Cloud & Digital', icon: 'fa-solid fa-cloud', desc: 'Cloud, websites, domains and email solutions.' },
    { name: 'CCTV & Electronic Systems', icon: 'fa-solid fa-video', desc: 'Surveillance, access control and biometric systems.' }
  ];
  featuredProjects = PROJECTS.slice(0, 3);
  featuredProducts = PRODUCTS.slice(0, 3);
  whyUs = [
    { icon: 'fa-solid fa-user-gear', title: 'Professional Expertise', desc: 'Certified professionals with years of hands-on ICT experience across industries.' },
    { icon: 'fa-solid fa-lightbulb', title: 'Innovative Solutions', desc: 'Modern technology approaches tailored to real business problems.' },
    { icon: 'fa-solid fa-headset', title: 'Reliable Support', desc: 'Responsive technical support and maintenance when you need it most.' },
    { icon: 'fa-solid fa-bullseye', title: 'Customer Focused', desc: 'We listen first, then deliver solutions that truly fit your needs.' },
    { icon: 'fa-solid fa-award', title: 'Quality Delivery', desc: 'Every project is tested, documented and delivered to the highest standard.' },
    { icon: 'fa-solid fa-hand-holding-dollar', title: 'Affordable Pricing', desc: 'Cost-effective ICT solutions that deliver real return on investment.' }
  ];

  ngOnInit(): void {
    // Scroll to top on navigation
    window.scrollTo(0, 0);
  }
}
