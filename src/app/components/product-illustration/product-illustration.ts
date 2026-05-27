import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-illustration',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'illustration-wrapper size-' + size()" [style.--product-color]="colorHex()">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" class="botanical-svg">
        <defs>
          <!-- Background leaf glow -->
          <radialGradient id="leaf-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#2C5E43" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#2C5E43" stop-opacity="0" />
          </radialGradient>
          
          <!-- Product primary gradient -->
          <linearGradient id="product-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" [attr.stop-color]="colorHex()" />
            <stop offset="60%" [attr.stop-color]="darkenColor(colorHex(), -20)" />
            <stop offset="100%" [attr.stop-color]="darkenColor(colorHex(), -40)" />
          </linearGradient>
          
          <!-- Cap gold gradient -->
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#D4AF37" />
            <stop offset="30%" stop-color="#F3E5AB" />
            <stop offset="70%" stop-color="#AA7C11" />
            <stop offset="100%" stop-color="#D4AF37" />
          </linearGradient>
          
          <!-- Glass reflection gradient -->
          <linearGradient id="glass-reflect" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
            <stop offset="20%" stop-color="#ffffff" stop-opacity="0.05" />
            <stop offset="90%" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.2" />
          </linearGradient>
        </defs>

        <!-- Ambient shadow & organic background details -->
        <circle cx="100" cy="215" r="50" fill="url(#leaf-glow)" />
        <ellipse cx="100" cy="218" rx="45" ry="8" fill="rgba(28,36,33,0.12)" />
        
        <!-- Floating Botanical Leaves (vector backdrop) -->
        <g class="bg-leaves">
          <!-- Leaf 1 (Left background) -->
          <path d="M40 180 C30 150 45 120 70 110 C65 135 50 165 40 180 Z" fill="#2C5E43" fill-opacity="0.07" />
          <path d="M40 180 Q52 145 70 110" stroke="#2C5E43" stroke-opacity="0.12" stroke-width="1.5" />
          <!-- Leaf 2 (Right background) -->
          <path d="M165 140 C175 110 160 80 135 70 C140 95 155 125 165 140 Z" fill="#2C5E43" fill-opacity="0.06" transform="rotate(15 150 100)" />
        </g>

        <!-- Vector render based on IconType -->
        
        <!-- ================= DROPPER BOTTLE ================= -->
        @if (iconType() === 'dropper') {
          <g class="dropper-group animate-hover">
            <!-- Glass Bottle Body -->
            <rect x="65" y="100" width="70" height="100" rx="14" fill="url(#product-grad)" stroke="#E6E1D8" stroke-width="1" />
            <rect x="65" y="100" width="70" height="100" rx="14" fill="url(#glass-reflect)" />
            
            <!-- Neck -->
            <rect x="85" y="85" width="30" height="15" fill="#E6E1D8" stroke="#D1C9BD" stroke-width="1" />
            
            <!-- Golden Collar -->
            <rect x="80" y="77" width="40" height="10" rx="2" fill="url(#gold-grad)" />
            
            <!-- Rubber bulb dropper top -->
            <path d="M88 77 C88 50 112 50 112 77 Z" fill="#FDFBF7" stroke="#E6E1D8" stroke-width="1" />
            
            <!-- Dropper tube reflection -->
            <line x1="100" y1="90" x2="100" y2="180" stroke="rgba(255,255,255,0.4)" stroke-dasharray="4 2" stroke-width="2" />
            
            <!-- Elegant Label -->
            <rect x="71" y="120" width="58" height="60" rx="4" fill="#FDFBF7" stroke="#C29F6C" stroke-width="0.5" />
            <!-- Gold Leaf Emblem -->
            <path d="M100 135 C95 128 100 120 100 120 C100 120 105 128 100 135 Z" fill="#C29F6C" />
            <line x1="100" y1="123" x2="100" y2="135" stroke="#FDFBF7" stroke-width="0.5" />
            <!-- Text lines on label -->
            <text x="100" y="152" font-size="6" font-family="'Plus Jakarta Sans'" font-weight="700" fill="#1C2421" text-anchor="middle" letter-spacing="1">RI ORGANIC</text>
            <text x="100" y="162" font-size="4.5" font-family="'Cormorant Garamond'" font-weight="600" fill="#5E6963" text-anchor="middle" letter-spacing="0.5">Nectar Serum</text>
            <circle cx="100" cy="172" r="1.5" fill="#C29F6C" />
          </g>
        }

        <!-- ================= CREAM JAR ================= -->
        @if (iconType() === 'cream-jar') {
          <g class="jar-group animate-hover">
            <!-- Glass Jar Body -->
            <rect x="55" y="115" width="90" height="85" rx="20" fill="url(#product-grad)" stroke="#E6E1D8" stroke-width="1" />
            <rect x="55" y="115" width="90" height="85" rx="20" fill="url(#glass-reflect)" />
            
            <!-- Neck & Golden Lid -->
            <rect x="60" y="93" width="80" height="23" rx="4" fill="url(#gold-grad)" stroke="#AA7C11" stroke-width="0.5" />
            <!-- Highlight on gold lid -->
            <rect x="70" y="96" width="60" height="3" fill="rgba(255,255,255,0.4)" rx="1" />
            
            <!-- Label -->
            <rect x="63" y="135" width="74" height="48" rx="4" fill="#FDFBF7" stroke="#C29F6C" stroke-width="0.5" />
            <!-- Gold Leaf Emblem -->
            <path d="M100 148 C96 142 100 136 100 136 C100 136 104 142 100 148 Z" fill="#C29F6C" />
            <!-- Text on label -->
            <text x="100" y="163" font-size="6.5" font-family="'Plus Jakarta Sans'" font-weight="700" fill="#1C2421" text-anchor="middle" letter-spacing="1">RI ORGANIC</text>
            <text x="100" y="173" font-size="4.5" font-family="'Cormorant Garamond'" font-weight="600" fill="#5E6963" text-anchor="middle">Botanical Cream</text>
          </g>
        }

        <!-- ================= SPRAY BOTTLE ================= -->
        @if (iconType() === 'spray-bottle') {
          <g class="spray-group animate-hover">
            <!-- Tall Spray Bottle Body -->
            <rect x="68" y="90" width="64" height="115" rx="12" fill="url(#product-grad)" stroke="#E6E1D8" stroke-width="1" />
            <rect x="68" y="90" width="64" height="115" rx="12" fill="url(#glass-reflect)" />
            
            <!-- Pump Collar -->
            <rect x="80" y="76" width="40" height="15" fill="#E6E1D8" stroke="#D1C9BD" stroke-width="0.5" />
            <rect x="78" y="71" width="44" height="6" fill="url(#gold-grad)" />
            
            <!-- Spray head -->
            <path d="M90 71 L90 56 C90 54 92 52 94 52 L104 52 C106 52 108 54 108 56 L108 71 Z" fill="#FDFBF7" stroke="#E6E1D8" stroke-width="0.5" />
            <!-- Spray nozzle hole -->
            <rect x="103" y="58" width="5" height="3" fill="#D4AF37" />
            
            <!-- Protective Cap (Clear glass overlay) -->
            <path d="M78 71 L78 45 C78 41 82 38 86 38 L114 38 C118 38 122 41 122 45 L122 71 Z" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
            
            <!-- Dip tube inside -->
            <line x1="100" y1="76" x2="100" y2="190" stroke="rgba(28,36,33,0.15)" stroke-width="1.5" />
            
            <!-- Label -->
            <rect x="74" y="112" width="52" height="70" rx="4" fill="#FDFBF7" stroke="#C29F6C" stroke-width="0.5" />
            <path d="M100 128 C96 122 100 115 100 115 C100 115 104 122 100 128 Z" fill="#C29F6C" />
            <text x="100" y="145" font-size="6.2" font-family="'Plus Jakarta Sans'" font-weight="700" fill="#1C2421" text-anchor="middle" letter-spacing="1">RI ORGANIC</text>
            <text x="100" y="157" font-size="4.2" font-family="'Cormorant Garamond'" font-weight="600" fill="#5E6963" text-anchor="middle">Hydrating Mist</text>
            <line x1="85" y1="167" x2="115" y2="167" stroke="#E6E1D8" stroke-width="0.5" />
            <text x="100" y="174" font-size="4" font-family="'Plus Jakarta Sans'" fill="#5E6963" text-anchor="middle">FLORAL ELIXIR</text>
          </g>
        }

        <!-- ================= TUBE ================= -->
        @if (iconType() === 'tube') {
          <g class="tube-group animate-hover">
            <!-- Squeeze Tube Body (Tapered shape) -->
            <path d="M60 55 L140 55 C135 125 125 175 115 195 L85 195 C75 175 65 125 60 55 Z" fill="url(#product-grad)" stroke="#E6E1D8" stroke-width="1" />
            <path d="M60 55 L140 55 C135 125 125 175 115 195 L85 195 C75 175 65 125 60 55 Z" fill="url(#glass-reflect)" />
            
            <!-- Crimped end lines -->
            <line x1="60" y1="55" x2="140" y2="55" stroke="#E6E1D8" stroke-width="3" />
            <line x1="65" y1="60" x2="135" y2="60" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" stroke-dasharray="1 1" />
            
            <!-- Screw Cap -->
            <rect x="80" y="195" width="40" height="18" rx="2" fill="#FDFBF7" stroke="#D1C9BD" stroke-width="1" />
            <line x1="88" y1="195" x2="88" y2="213" stroke="#E6E1D8" stroke-width="1" />
            <line x1="96" y1="195" x2="96" y2="213" stroke="#E6E1D8" stroke-width="1" />
            <line x1="104" y1="195" x2="104" y2="213" stroke="#E6E1D8" stroke-width="1" />
            <line x1="112" y1="195" x2="112" y2="213" stroke="#E6E1D8" stroke-width="1" />
            
            <!-- Label (aligned with tapered angle) -->
            <path d="M68 85 L132 85 L121 165 L79 165 Z" fill="#FDFBF7" stroke="#C29F6C" stroke-width="0.5" />
            <!-- Gold leaf logo -->
            <path d="M100 102 C96 96 100 89 100 89 C100 89 104 96 100 102 Z" fill="#C29F6C" />
            <text x="100" y="119" font-size="6.5" font-family="'Plus Jakarta Sans'" font-weight="700" fill="#1C2421" text-anchor="middle" letter-spacing="1">RI ORGANIC</text>
            <text x="100" y="131" font-size="4.5" font-family="'Cormorant Garamond'" font-weight="600" fill="#5E6963" text-anchor="middle">Botanical Cleanser</text>
            <circle cx="100" cy="143" r="1.5" fill="#C29F6C" />
            <text x="100" y="153" font-size="4" font-family="'Plus Jakarta Sans'" fill="#5E6963" text-anchor="middle" letter-spacing="0.5">CRUELTY FREE</text>
          </g>
        }

        <!-- ================= WELLNESS SALT BAG ================= -->
        @if (iconType() === 'salt-bag') {
          <g class="salt-group animate-hover">
            <!-- Organic Paper pouch / glass salt bag -->
            <path d="M65 60 L135 60 C140 100 148 170 138 200 L62 200 C52 170 60 100 65 60 Z" fill="url(#product-grad)" stroke="#E6E1D8" stroke-width="1" />
            
            <!-- Ziploc seal details -->
            <rect x="63" y="70" width="74" height="4" fill="url(#gold-grad)" />
            
            <!-- Tear notch -->
            <path d="M63 78 L67 78 L65 82 Z" fill="#C29F6C" />
            <path d="M137 78 L133 78 L135 82 Z" fill="#C29F6C" />
            
            <!-- Texture / Salt specs inside transparent overlay -->
            <circle cx="85" cy="170" r="1.5" fill="#ffffff" fill-opacity="0.6" />
            <circle cx="115" cy="180" r="1.2" fill="#ffffff" fill-opacity="0.5" />
            <circle cx="75" cy="190" r="1.8" fill="#ffffff" fill-opacity="0.4" />
            <circle cx="95" cy="195" r="1" fill="#ffffff" fill-opacity="0.7" />
            <circle cx="120" cy="165" r="1.5" fill="#ffffff" fill-opacity="0.4" />
            <circle cx="105" cy="175" r="1.2" fill="#ffffff" fill-opacity="0.5" />
            
            <!-- Label -->
            <rect x="70" y="95" width="60" height="65" rx="4" fill="#FDFBF7" stroke="#C29F6C" stroke-width="0.5" />
            <path d="M100 110 C96 104 100 98 100 98 C100 98 104 104 100 110 Z" fill="#C29F6C" />
            <text x="100" y="126" font-size="6.5" font-family="'Plus Jakarta Sans'" font-weight="700" fill="#1C2421" text-anchor="middle" letter-spacing="1">RI ORGANIC</text>
            <text x="100" y="137" font-size="4.5" font-family="'Cormorant Garamond'" font-weight="600" fill="#5E6963" text-anchor="middle">Therapy Salts</text>
            <line x1="82" y1="145" x2="118" y2="145" stroke="#E6E1D8" stroke-width="0.5" />
            <text x="100" y="151" font-size="4.2" font-family="'Plus Jakarta Sans'" fill="#C29F6C" text-anchor="middle">100% PURE SOAK</text>
          </g>
        }
      </svg>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .illustration-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      margin: auto;
      transition: var(--transition-smooth);
    }
    
    .botanical-svg {
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 8px 16px rgba(28, 36, 33, 0.06));
      overflow: visible;
    }

    /* Size Variations */
    .size-sm {
      width: 80px;
      height: 96px;
    }
    .size-md {
      width: 150px;
      height: 180px;
    }
    .size-lg {
      width: 240px;
      height: 288px;
    }
    .size-xl {
      width: 320px;
      height: 384px;
    }

    @media (max-width: 768px) {
      .size-xl {
        width: 260px;
        height: 312px;
      }
    }

    /* Interactive Hover effects */
    .animate-hover {
      transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
      transform-origin: 100px 200px;
    }
    
    .illustration-wrapper:hover .animate-hover {
      transform: scale(1.04) translateY(-4px);
    }
    
    .illustration-wrapper:hover .bg-leaves path:first-child {
      transform: translate(-3px, -2px) rotate(-2deg);
      fill-opacity: 0.12;
      transition: var(--transition-smooth);
    }
    
    .illustration-wrapper:hover .bg-leaves path:last-child {
      transform: translate(3px, -1px) rotate(2deg);
      fill-opacity: 0.1;
      transition: var(--transition-smooth);
    }
    
    .bg-leaves path {
      transition: var(--transition-smooth);
      transform-origin: 100px 120px;
    }
  `
})
export class ProductIllustrationComponent {
  // Input signals
  readonly colorHex = input<string>('#ECC7C7');
  readonly iconType = input<'dropper' | 'cream-jar' | 'spray-bottle' | 'tube' | 'salt-bag'>('dropper');
  readonly size = input<'sm' | 'md' | 'lg' | 'xl'>('md');

  // Helper method to darken/lighten brand color dynamically for 3D gradients
  darkenColor(hex: string, percent: number): string {
    // If invalid hex, return a generic dark green
    if (!hex || hex.charAt(0) !== '#') return '#193D2A';
    
    let R = parseInt(hex.substring(1, 3), 16);
    let G = parseInt(hex.substring(3, 5), 16);
    let B = parseInt(hex.substring(5, 7), 16);

    R = Math.max(0, Math.min(255, R + percent));
    G = Math.max(0, Math.min(255, G + percent));
    B = Math.max(0, Math.min(255, B + percent));

    const rHex = R.toString(16).padStart(2, '0');
    const gHex = G.toString(16).padStart(2, '0');
    const bHex = B.toString(16).padStart(2, '0');

    return `#${rHex}${gHex}${bHex}`;
  }
}
