import { Component, inject, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../data/products';
import { ProductIllustrationComponent } from '../../components/product-illustration/product-illustration';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductIllustrationComponent],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.scss']
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // Detail Page signals
  readonly product = signal<Product | undefined>(undefined);
  readonly qty = signal<number>(1);
  readonly activeTab = signal<'benefits' | 'ingredients' | 'usage'>('benefits');
  readonly relatedProducts = signal<Product[]>([]);

  // Glossary Overlay state signals
  readonly activeIngredientName = signal<string>('');
  readonly activeIngredientDesc = signal<string>('');

  private paramsSub?: Subscription;

  // Key ingredients dictionary
  private readonly ingredientsDictionary: Record<string, string> = {
    'Organic Rosa Damascena Flower Water': 'A pristine steam-distilled floral water. Calms skin redness, balances skin oils, and delivers deep soothing hydration.',
    'L-Ascorbic Acid (Vitamin C)': 'A highly active, stable antioxidant. Stimulates collagen production, fades sun spots, and clarifies skin dullness.',
    'Ferulic Acid': 'A plant-based antioxidant. Doubles the effectiveness of Vitamin C while shielding skin from pollution particles.',
    'Sodium Hyaluronate': 'A highly active water-binding compound. Deeply penetrates skin pores to hold 1000x its weight in moisture, plumping lines.',
    'Bakuchiol (Plant Retinol)': 'A premium, non-irritating retinol alternative. Smooths out wrinkles, refines pores, and boosts skin cell turnover.',
    'Organic Melaleuca Alternifolia (Tea Tree) Oil': 'A natural anti-bacterial extract. Heals blemishes, reduces inflammation, and regulates skin oil production.',
    'Organic Camellia Sinensis (Matcha) Powder': 'High-grade green tea powder. Delivers concentrated chlorophyll and antioxidants to detoxify pores and neutralize free radicals.',
    '100% Pure Cold-Pressed Rosa Rubiginosa (Rosehip) Seed Oil': 'A rich botanical oil loaded with Vitamin A (retinoic acid) and Omegas. Deeply repairs scars, skin textures, and brightens dull spots.',
    'Niacinamide (Vitamin B3)': 'A multi-functional skin restorer. Rebuilds skin barrier, tightens sagging pores, and fades redness.',
    'Organic Aloe Barbadensis Leaf Juice': 'Pure organic aloe juice. Instantly cools heat, provides oil-free moisture, and accelerates skin cell healing.',
    'Organic Shea Butter': 'A rich, nourishing plant fat. Hydrates dry skin layers and reinforces skin lipid barriers.',
    'Organic Rosmarinus Officinalis (Rosemary) Oil': 'A stimulating essential oil. Boosts blood circulation in hair roots, clearing dandruff and promoting hair growth.',
    '100% Pure Argania Spinosa (Argan) Kernel Oil': 'Moroccan golden oil. Smooths out frizz, protects hair from heat styling damage, and delivers rich hair shine.',
    'Colloidal Oatmeal': 'Finely ground oats. Clinically proven to soothe skin itchiness, eczema patches, and moisture barrier depletion.',
    '100% Pure Lavandula Angustifolia (Lavender) Flower Oil': 'Therapeutic lavender oil. Renowned for calming hyperactive nervous systems and inducing deep sleep waves.',
    'Zinc Oxide': 'A natural, non-nano mineral sunblock. Reflects UV rays safely while calming inflamed sensitive skin.',
    'Aloe Barbadensis Leaf Juice': 'Pure organic aloe juice. Instantly cools heat, provides oil-free moisture, and accelerates skin cell healing.',
    'Sodium Hyaluronate (Multi-Weight)': 'A multi-layer hydrating hyaluronic compound that holds 1000x its weight in water, smoothing dry creases.',
    'Squalane (Olive derived)': 'A stable, oil-free hydrator that mimics natural skin squalene to moisturize and prevent cell oxidative damage.',
    'Kaolin Clay': 'A gentle mineral clay that pulls micro-toxins and oil from pores without drying out sensitive skin.',
    'Biotin': 'Vitamin B7. Reinforces keratin bonds in hair and skin to reduce breakage and stimulate follicle thickness.'
  };

  ngOnInit(): void {
    // Monitor id parameter to reload component dynamically (especially on related products clicks)
    this.paramsSub = this.route.params.subscribe(params => {
      const id = Number(params['id']);
      const found = this.productService.getProductById(id);
      
      if (found) {
        this.product.set(found);
        this.qty.set(1);
        this.activeTab.set('benefits');
        this.relatedProducts.set(this.productService.getRelatedProducts(found.category, found.id));
      } else {
        // Redirect to shop if product not found
        this.router.navigate(['/shop']);
      }
      
      // Auto scroll to top on load
      window.scrollTo(0, 0);
    });
  }

  ngOnDestroy(): void {
    if (this.paramsSub) {
      this.paramsSub.unsubscribe();
    }
  }

  // Qty actions
  incrementQty(): void {
    this.qty.set(this.qty() + 1);
  }

  decrementQty(): void {
    if (this.qty() > 1) {
      this.qty.set(this.qty() - 1);
    }
  }

  addToCart(): void {
    const prod = this.product();
    if (prod) {
      this.cartService.addToCart(prod, this.qty());
    }
  }

  setTab(tab: 'benefits' | 'ingredients' | 'usage'): void {
    this.activeTab.set(tab);
  }

  // Ingredients Glossary actions
  lookupIngredient(ingredient: string): void {
    // Look up ingredient description in dictionary
    // We clean up trailing/leading spaces and match keys
    const cleanKey = ingredient.trim();
    const description = this.ingredientsDictionary[cleanKey] || 
                        this.ingredientsDictionary[cleanKey.split('(')[0].trim()] || // try matching without bracket info
                        'A premium organic botanical extract packed with natural nutrients to support your body\'s cellular defense.';
    
    this.activeIngredientName.set(cleanKey);
    this.activeIngredientDesc.set(description);
  }

  closeGlossary(): void {
    this.activeIngredientName.set('');
    this.activeIngredientDesc.set('');
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
  }
}
