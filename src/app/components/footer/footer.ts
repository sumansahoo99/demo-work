import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class FooterComponent {
  // Subscription form signals
  readonly emailInput = signal<string>('');
  readonly isSubscribed = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  handleSubscribe(event: Event): void {
    event.preventDefault();
    const email = this.emailInput().trim();
    
    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      this.errorMessage.set('Please enter your email address.');
      return;
    }
    
    if (!emailRegex.test(email)) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    // Success flow
    this.errorMessage.set('');
    this.isSubscribed.set(true);
    this.emailInput.set('');

    // Auto-reset success message after 5 seconds
    setTimeout(() => {
      this.isSubscribed.set(false);
    }, 5000);
  }
}
