import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { NosotrosComponent } from './pages/nosotros/nosotros.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { ContactoComponent } from './pages/contacto/contacto.component';

export const routes: Routes = [
  { path: '', component: InicioComponent, title: 'Karnil Collection SAC | Inicio' },
  { path: 'nosotros', component: NosotrosComponent, title: 'Karnil Collection SAC | Nosotros' },
  { path: 'productos', component: ProductosComponent, title: 'Karnil Collection SAC | Portafolio de Productos' },
  { path: 'contacto', component: ContactoComponent, title: 'Karnil Collection SAC | Contáctenos' },
  { path: '**', redirectTo: '' }
];
