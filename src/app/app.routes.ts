import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { ServiceDetailsComponent } from './pages/service-details/service-details.component';
import { ProductsComponent } from './pages/products/products.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { ContactComponent } from './pages/contact/contact.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'KEL HUB — Home' },
  { path: 'about', component: AboutComponent, title: 'About Us — KEL HUB' },
  { path: 'services', component: ServicesComponent, title: 'Services — KEL HUB' },
  { path: 'services/:id', component: ServiceDetailsComponent, title: 'Service — KEL HUB' },
  { path: 'products', component: ProductsComponent, title: 'Products — KEL HUB' },
  { path: 'portfolio', component: PortfolioComponent, title: 'Portfolio — KEL HUB' },
  { path: 'contact', component: ContactComponent, title: 'Contact — KEL HUB' },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found — KEL HUB' }
];
