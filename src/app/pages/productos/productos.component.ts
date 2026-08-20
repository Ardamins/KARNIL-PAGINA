import { Component, OnInit, inject } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { CategoriaService } from '../../core/services/categoria.service';
import { ProductoService } from '../../core/services/producto.service';
import { Categoria } from '../../core/models/categoria.model';
import { ProductoImagen } from '../../core/models/producto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent implements OnInit {
  private categoriaService = inject(CategoriaService);
  private productoService = inject(ProductoService);

  categorias: Categoria[] = [];
  categoriaActiva: Categoria | null = null;
  imagenesMostrar: ProductoImagen[] = [];

  cargandoCategorias = false;
  cargandoProductos = false;
  errorCategorias = false;
  errorProductos = false;

  // Modal para imagen grande
  modalAbierto = false;
  imagenModal: string = '';
  nombreModal: string = '';

  // Menú móvil
  menuAbierto = false;

  // Datos de prueba con tu estructura exacta
  datosPrueba = {
    categorias: [
      { 
        id: 1, 
        nombre: 'Polos Publicitarios', 
        slug: 'polos', 
        descripcion: 'Polos con estampado o bordado / Material Algodón 20/1, 30/1 y 24/1',
        orden: 1
      },
      { 
        id: 2, 
        nombre: 'Polos Camiseros', 
        slug: 'camisero', 
        descripcion: 'Polos tipo camisa para eventos formales',
        orden: 2
      },
      { 
        id: 3, 
        nombre: 'Gorras Publicitarias', 
        slug: 'gorros', 
        descripcion: 'Gorras personalizadas con bordado de alta calidad',
        orden: 3
      },
      { 
        id: 4, 
        nombre: 'Bolsas Ecológicas', 
        slug: 'bolsos', 
        descripcion: 'Bolsas ecológicas personalizadas para tu marca',
        orden: 4
      },
      { 
        id: 5, 
        nombre: 'Mandiles Publicitarios', 
        slug: 'mandil', 
        descripcion: 'Mandiles personalizados para negocios de alimentos',
        orden: 5
      },
      { 
        id: 6, 
        nombre: 'Chalecos', 
        slug: 'chalecos', 
        descripcion: 'Chalecos corporativos con bordado',
        orden: 6
      },
      { 
        id: 7, 
        nombre: 'Casacas', 
        slug: 'casacas', 
        descripcion: 'Casacas deportivas y corporativas',
        orden: 7
      },
      { 
        id: 8, 
        nombre: 'Trajes de Anfitrionas', 
        slug: 'trajes', 
        descripcion: 'Trajes ejecutivos para eventos y ferias',
        orden: 8
      }
    ],
    productos: {
      'polos': {
        imagenes: ['polo1.PNG', 'polo2.PNG', 'polo3.PNG', 'polo4.PNG', 'polo5.PNG', 'polo6.PNG']
      },
      'camisero': {
        imagenes: ['camisero1.PNG', 'camisero2.PNG', 'camisero3.PNG', 'camisero4.PNG', 'camisero5.PNG', 'camisero6.PNG']
      },
      'gorros': {
        imagenes: ['gorro1.jpg', 'gorro2.jpg', 'gorro3.jpg']
      },
      'bolsos': {
        imagenes: ['bolso1.jpg','bolso2.jpg']
      },
      'mandil': {
        imagenes: ['madil1.jpg', 'mandil2.jpg', 'mandil3.jpg']
      },
      'chalecos': {
        imagenes: ['chaleco1.PNG', 'chaleco2.PNG', 'chaleco3.PNG', 'chaleco4.PNG', 'chaleco6.PNG', 'cheleco5.PNG']
      },
      'casacas': {
        imagenes: ['casaca1.PNG', 'casaca2.PNG', 'casaca3.PNG', 'casaca4.PNG', 'casaca5.PNG', 'casaca6.PNG', 'casaca7.PNG', 'casaca8.PNG', 'casaca9.PNG']
      },
      'trajes': {
        imagenes: ['traje1.PNG', 'traje2.PNG', 'traje3.PNG', 'traje4.PNG', 'traje5.PNG', 'traje6.PNG']
      }
    }
  };

  ngOnInit(): void {
    this.usarDatosPrueba();
  }

  usarDatosPrueba(): void {
    this.categorias = this.datosPrueba.categorias;
    this.cargandoCategorias = false;
    if (this.categorias.length > 0) {
      this.seleccionarCategoria(this.categorias[0]);
    }
  }

  seleccionarCategoria(categoria: Categoria): void {
    this.categoriaActiva = categoria;
    this.cargandoProductos = false;
    this.errorProductos = false;
    this.imagenesMostrar = [];
    this.menuAbierto = false; // Cerrar menú al seleccionar

    this.usarProductosPrueba(categoria);
  }

  private usarProductosPrueba(categoria: Categoria): void {
    const productosPrueba = this.datosPrueba.productos[categoria.slug as keyof typeof this.datosPrueba.productos];
    if (productosPrueba && productosPrueba.imagenes) {
      this.imagenesMostrar = productosPrueba.imagenes.map((nombreImg, index) => ({
        id: index + 1,
        urlImagen: `assets/images/portafolio/${categoria.slug}/${nombreImg}`,
        textoAlt: `${categoria.nombre} - Producto ${index + 1}`,
        orden: index
      }));
    } else {
      this.imagenesMostrar = [];
    }
  }

  toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  // Manejador de errores - Intenta con diferentes extensiones
  onImageError(event: Event): void {
    const imgElement = event.target as HTMLImageElement;
    const url = imgElement.src;
    const baseUrl = url.replace(/\.[^.]+$/, '');
    const extensiones = ['PNG', 'png', 'JPG', 'jpg', 'JPEG', 'jpeg'];
    
    for (const ext of extensiones) {
      const nuevaUrl = `${baseUrl}.${ext}`;
      if (nuevaUrl !== url) {
        const testImg = new Image();
        testImg.onload = () => {
          imgElement.src = nuevaUrl;
          imgElement.alt = 'Producto Karnil Collection';
        };
        testImg.src = nuevaUrl;
        return;
      }
    }
    
    imgElement.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="228" height="336" viewBox="0 0 228 336"%3E%3Crect width="228" height="336" fill="%23f4f4f4"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="14" fill="%23999" text-anchor="middle" dy=".3em"%3EProducto%3C/text%3E%3C/svg%3E';
    imgElement.alt = 'Producto no disponible';
  }

  // Abrir modal con la imagen
  abrirModal(imagenUrl: string, nombre: string): void {
    this.imagenModal = imagenUrl;
    this.nombreModal = nombre || 'Producto Karnil Collection';
    this.modalAbierto = true;
    document.body.style.overflow = 'hidden';
  }

  // Cerrar modal
  cerrarModal(): void {
    this.modalAbierto = false;
    document.body.style.overflow = 'auto';
  }
}