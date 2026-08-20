export interface ProductoImagen {
  id: number;
  urlImagen: string;
  textoAlt: string;
  orden: number;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  material: string;
  categoriaSlug: string;
  imagenes: ProductoImagen[];
}
