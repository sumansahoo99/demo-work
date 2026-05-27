import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ProductIllustrationComponent } from '../product-illustration/product-illustration';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductIllustrationComponent],
  templateUrl: './cart-drawer.html',
  styleUrls: ['./cart-drawer.scss']
})
export class CartDrawerComponent {
  readonly cartService = inject(CartService);

  closeCart(): void {
    this.cartService.toggleCart(false);
  }

  incrementQuantity(productId: number, currentQty: number): void {
    this.cartService.updateQuantity(productId, currentQty + 1);
  }

  decrementQuantity(productId: number, currentQty: number): void {
    this.cartService.updateQuantity(productId, currentQty - 1);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }
}
