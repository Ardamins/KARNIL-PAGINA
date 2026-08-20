import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SlideHero {
  imagen: string;
  alt: string;
}

interface Producto {
  nombre: string;
  imagen: string;
  alt: string;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  // BANNER GRANDE - Solo 2 banners iniciales
  slides: SlideHero[] = [
    { 
      imagen: 'assets/images/banners/banner-1.jpg', 
      alt: 'Polos publicitarios Karnil Collection' 
    },
    { 
      imagen: 'assets/images/banners/banner-2.jpg', 
      alt: 'Gorras publicitarias Karnil Collection' 
    }
  ];

  slideActual = 0;
  transicionActiva = false;

  // URL del banner de uniformes
  bannerUniformesUrl = 'assets/images/banners/banner-3.jpg';

  // Logo de la empresa
  logoUrl = 'assets/images/logo/logokarnil.png';

  // Productos - Imágenes desde productos-inicio (sin texto, las imágenes ya lo tienen)
  productos: Producto[] = [
    { 
      nombre: 'Polos Publicitarios',
      imagen: 'assets/images/productos-inicio/polo.PNG',
      alt: 'Polos Publicitarios Karnil Collection'
    },
    { 
      nombre: 'Gorras Publicitarias',
      imagen: 'assets/images/productos-inicio/gorro.PNG',
      alt: 'Gorras Publicitarias Karnil Collection'
    },
    { 
      nombre: 'Bolsas Ecológicas',
      imagen: 'assets/images/productos-inicio/bolso.PNG',
      alt: 'Bolsas Ecológicas Karnil Collection'
    },
    { 
      nombre: 'Mandiles Publicitarios',
      imagen: 'assets/images/productos-inicio/mandil.PNG',
      alt: 'Mandiles Publicitarios Karnil Collection'
    },
    { 
      nombre: 'Chalecos',
      imagen: 'assets/images/productos-inicio/chaleco.PNG',
      alt: 'Chalecos Karnil Collection'
    },
    { 
      nombre: 'Casacas',
      imagen: 'assets/images/productos-inicio/casaca.PNG',
      alt: 'Casacas Karnil Collection'
    }
  ];

  anterior(): void {
    if (this.transicionActiva) return;
    
    this.transicionActiva = true;
    this.slideActual = this.slideActual === 0 ? this.slides.length - 1 : this.slideActual - 1;

    setTimeout(() => {
      this.transicionActiva = false;
    }, 600);
  }

  siguiente(): void {
    if (this.transicionActiva) return;
    
    this.transicionActiva = true;
    this.slideActual = this.slideActual === this.slides.length - 1 ? 0 : this.slideActual + 1;

    setTimeout(() => {
      this.transicionActiva = false;
    }, 600);
  }

  irASlide(index: number): void {
    if (this.transicionActiva || index === this.slideActual) return;
    
    this.transicionActiva = true;
    this.slideActual = index;

    setTimeout(() => {
      this.transicionActiva = false;
    }, 600);
  }
}