import { Injectable } from '@angular/core';
import { Product, PRODUCTS } from '../data/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly products: Product[] = PRODUCTS;

  constructor() {}

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getBestsellers(): Product[] {
    return this.products.filter(p => p.isBestseller);
  }

  getNewArrivals(): Product[] {
    return this.products.filter(p => p.isNew);
  }

  getRelatedProducts(category: string, excludeId: number): Product[] {
    return this.products
      .filter(p => p.category === category && p.id !== excludeId)
      .slice(0, 4); // Limit to 4 related products
  }

  getAllIngredients(): string[] {
    const ingredientsSet = new Set<string>();
    this.products.forEach(product => {
      product.ingredients.forEach(ingredient => {
        // Clean up ingredient names slightly if needed, but keeping them as is works great.
        // We'll trim them just in case.
        ingredientsSet.add(ingredient.trim());
      });
    });
    return Array.from(ingredientsSet).sort();
  }

  getFilteredProducts(filters: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    skinType?: string;
    rating?: number;
    sortBy?: string;
  }): Product[] {
    let result = [...this.products];

    // Category Filter
    if (filters.category && filters.category !== 'all') {
      result = result.filter(p => p.category === filters.category);
    }

    // Search Filter
    if (filters.search && filters.search.trim() !== '') {
      const searchLower = filters.search.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchLower) || 
        p.description.toLowerCase().includes(searchLower) ||
        p.ingredients.some(ing => ing.toLowerCase().includes(searchLower))
      );
    }

    // Price Filter
    if (filters.minPrice !== undefined) {
      result = result.filter(p => p.price >= (filters.minPrice ?? 0));
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter(p => p.price <= (filters.maxPrice ?? 100));
    }

    // Skin Type / Suitability Filter
    if (filters.skinType && filters.skinType !== 'all') {
      result = result.filter(p => 
        p.skinType.some(st => st.toLowerCase().includes(filters.skinType!.toLowerCase())) ||
        p.skinType.includes('All Skin Types')
      );
    }

    // Rating Filter (minimum rating)
    if (filters.rating !== undefined) {
      result = result.filter(p => p.rating >= (filters.rating ?? 0));
    }

    // Sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'popularity':
          // Bestsellers first, then higher review count
          result.sort((a, b) => {
            if (a.isBestseller && !b.isBestseller) return -1;
            if (!a.isBestseller && b.isBestseller) return 1;
            return b.reviewsCount - a.reviewsCount;
          });
          break;
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'name-asc':
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        default:
          break;
      }
    }

    return result;
  }
}
