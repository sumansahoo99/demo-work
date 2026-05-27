import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'shop',
    loadComponent: () => import('./pages/shop/shop').then(m => m.ShopComponent)
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail').then(m => m.ProductDetailComponent)
  },
  // {
  //   path: 'about',
  //   loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent)
  // },
  // {
  //   path: 'contact',
  //   loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent)
  // },
  // {
  //   path: 'checkout',
  //   loadComponent: () => import('./pages/checkout/checkout').then(m => m.CheckoutComponent)
  // },
  {
    path: '**',
    redirectTo: ''
  }
];
