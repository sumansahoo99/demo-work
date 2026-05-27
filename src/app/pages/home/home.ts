import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../data/products';
import { ProductIllustrationComponent } from '../../components/product-illustration/product-illustration';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductIllustrationComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  // Home states
  readonly bestsellers = signal<Product[]>([]);
  readonly activeTestimonial = signal<number>(0);

  // Testimonials database
  readonly testimonials = [
    {
      name: 'Eleanor V. Rose',
      role: 'Clean Beauty Enthusiast',
      rating: 5,
      comment: 'The Vitamin C Glow Serum has completely transformed my complexion. My post-acne dark spots faded within two weeks! Absolutely in love with the glass bottle design too.'
    },
    {
      name: 'Marcus Sterling',
      role: 'Hair & Scalp Health Advocate',
      rating: 5,
      comment: 'Struggled with dry scalp flakes for years. The Rosemary Scalp Purifying Shampoo feels refreshing, smells incredible, and cleared my flakes entirely in three washes.'
    },
    {
      name: 'Sofia Chen',
      role: 'Organic Lifestyle Blogger',
      rating: 5,
      comment: 'Whipped lavender body butter is a sensory experience! It locks in moisture all night without any sticky feeling. I recommend this brand to all my readers.'
    }
  ];

  ngOnInit(): void {
    // Fetch bestsellers
    this.bestsellers.set(this.productService.getBestsellers().slice(0, 4));
  }

  addToCart(product: Product, event: Event): void {
    event.stopPropagation(); // Stop navigation to detail page
    this.cartService.addToCart(product, 1);
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
  }

  setTestimonial(index: number): void {
    this.activeTestimonial.set(index);
  }
}
