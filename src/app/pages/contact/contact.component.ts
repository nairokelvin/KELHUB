import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { SITE_INFO } from '../../core/data/site-info';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  site = SITE_INFO;

  form = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  submitted = false;

  ngOnInit(): void {
    window.scrollTo(0, 0);
  }

  get waLink(): string {
    const text = [
      `Name: ${this.form.name}`,
      `Email: ${this.form.email}`,
      `Phone: ${this.form.phone}`,
      `Subject: ${this.form.subject}`,
      '',
      this.form.message
    ].join('\n');
    return `https://wa.me/${this.site.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  get mailtoLink(): string {
    const subject = encodeURIComponent(`Website Inquiry: ${this.form.subject || 'General'}`);
    const body = encodeURIComponent(
      `Name: ${this.form.name}\nEmail: ${this.form.email}\nPhone: ${this.form.phone}\n\n${this.form.message}`
    );
    return `mailto:${this.site.email}?subject=${subject}&body=${body}`;
  }

  submit(): void {
    if (this.form.name && this.form.message) {
      this.submitted = true;
      window.open(this.waLink, '_blank', 'noopener');
    }
  }
}
