import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Cart state signals
  readonly cartItems = signal<CartItem[]>([]);
  readonly cartOpen = signal<boolean>(false);

  // LocalStorage sync
  constructor() {
    const savedCart = localStorage.getItem('ri_organic_cart');
    if (savedCart) {
      try {
        this.cartItems.set(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to load cart from storage', e);
      }
    }

    // Effect to sync cart state changes to LocalStorage
    effect(() => {
      localStorage.setItem('ri_organic_cart', JSON.stringify(this.cartItems()));
    });
  }

  // Computed signals
  readonly cartCount = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  });

  readonly cartSubtotal = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  });

  readonly shippingCost = computed(() => {
    const subtotal = this.cartSubtotal();
    if (subtotal === 0) return 0;
    return subtotal >= 50 ? 0 : 5.99; // Free shipping over $50
  });

  readonly cartTax = computed(() => {
    // 8% tax calculation
    return Number((this.cartSubtotal() * 0.08).toFixed(2));
  });

  readonly cartTotal = computed(() => {
    return Number((this.cartSubtotal() + this.shippingCost() + this.cartTax()).toFixed(2));
  });

  // Cart operations
  addToCart(product: Product, quantity: number = 1): void {
    const items = this.cartItems();
    const existingIndex = items.findIndex(item => item.product.id === product.id);

    if (existingIndex > -1) {
      // Update quantity
      const updated = [...items];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity
      };
      this.cartItems.set(updated);
    } else {
      // Add new item
      this.cartItems.set([...items, { product, quantity }]);
    }

    // Open the cart drawer automatically for visual confirmation
    this.cartOpen.set(true);
  }

  removeFromCart(productId: number): void {
    this.cartItems.set(
      this.cartItems().filter(item => item.product.id !== productId)
    );
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.cartItems.set(
      this.cartItems().map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  toggleCart(open?: boolean): void {
    if (open !== undefined) {
      this.cartOpen.set(open);
    } else {
      this.cartOpen.set(!this.cartOpen());
    }
  }
}
