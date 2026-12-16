import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { SITE_INFO } from '../../core/data/site-info';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule, RevealDirective],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  site = SITE_INFO;

  vision = 'To be the most trusted ICT partner for organizations seeking reliable, innovative technology solutions that drive growth and success.';
  mission = 'To deliver exceptional ICT services and products that empower individuals, businesses and institutions to achieve their goals through technology.';

  values = [
    { icon: 'fa-solid fa-handshake', title: 'Integrity', desc: 'We deal honestly and transparently with every client and partner.' },
    { icon: 'fa-solid fa-award', title: 'Excellence', desc: 'We pursue the highest standards in everything we deliver.' },
    { icon: 'fa-solid fa-users', title: 'Customer Focus', desc: 'Our clients\u2019 success is the measure of our own.' },
    { icon: 'fa-solid fa-lightbulb', title: 'Innovation', desc: 'We embrace new technologies to solve problems better.' },
    { icon: 'fa-solid fa-clock', title: 'Reliability', desc: 'We do what we say, when we say we will.' },
    { icon: 'fa-solid fa-leaf', title: 'Sustainability', desc: 'We build solutions designed to last and scale.' }
  ];

  objectives = [
    'Deliver quality ICT products and services that meet and exceed client expectations.',
    'Build long-term relationships founded on trust, value and measurable results.',
    'Continuously upgrade our skills and adopt emerging technologies.',
    'Contribute to the digital growth of businesses and institutions in our community.',
    'Maintain the highest standards of professionalism and service delivery.'
  ];
}
