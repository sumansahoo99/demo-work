import { Component, inject, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../data/products';
import { ProductIllustrationComponent } from '../../components/product-illustration/product-illustration';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule,  FormsModule, ProductIllustrationComponent],
  templateUrl: './shop.html',
  styleUrls: ['./shop.scss']
})
export class ShopComponent implements OnInit, OnDestroy {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // Filter signals
  readonly searchQuery = signal<string>('');
  readonly activeCategory = signal<string>('all');
  readonly maxPrice = signal<number>(50);
  readonly selectedSkinType = signal<string>('all');
  readonly minRating = signal<number>(0);
  readonly sortBy = signal<string>('popularity');

  // Mobile filters panel toggle state
  readonly mobileFiltersOpen = signal<boolean>(false);

  // Subscription for route parameters
  private queryParamsSub?: Subscription;

  // Reactively computed list of filtered products!
  readonly filteredProducts = computed(() => {
    return this.productService.getFilteredProducts({
      category: this.activeCategory(),
      search: this.searchQuery(),
      maxPrice: this.maxPrice(),
      skinType: this.selectedSkinType(),
      rating: this.minRating(),
      sortBy: this.sortBy()
    });
  });

  ngOnInit(): void {
    // Monitor query parameters to update active category (e.g. from home/footer link clicks)
    this.queryParamsSub = this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.activeCategory.set(params['category']);
      } else {
        this.activeCategory.set('all');
      }
      
      // Auto-scroll to top when shop opens
      window.scrollTo(0, 0);
    });
  }

  ngOnDestroy(): void {
    if (this.queryParamsSub) {
      this.queryParamsSub.unsubscribe();
    }
  }

  // Filter actions
  setCategory(category: string): void {
    this.activeCategory.set(category);
    // Update URL query parameters silently
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: category === 'all' ? {} : { category },
      queryParamsHandling: '' // overwrite
    });
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.activeCategory.set('all');
    this.maxPrice.set(50);
    this.selectedSkinType.set('all');
    this.minRating.set(0);
    this.sortBy.set('popularity');
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  toggleMobileFilters(): void {
    this.mobileFiltersOpen.set(!this.mobileFiltersOpen());
  }

  // Add to cart operation
  addToCart(product: Product, event: Event): void {
    event.stopPropagation(); // Avoid card click navigation
    this.cartService.addToCart(product, 1);
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
  }
}
