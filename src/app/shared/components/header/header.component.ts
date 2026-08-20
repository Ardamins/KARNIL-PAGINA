import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConfiguracionService } from '../../../core/services/configuracion.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  private configuracionService = inject(ConfiguracionService);

  menuAbierto = false;

  telefono1 = environment.telefono1;
  telefono2 = environment.telefono2;
  correo = environment.correo;
  facebookUrl = environment.facebookUrl;
  instagramUrl = environment.instagramUrl;
  youtubeUrl = environment.youtubeUrl;

  // LOGO - Usar ruta absoluta desde la raíz
  logoUrl = '/assets/images/logo/logokarnil.png';

  ngOnInit(): void {
    this.configuracionService.obtener().subscribe({
      next: (config) => {
        if (config) {
          this.telefono1 = config['telefono1'] ?? this.telefono1;
          this.telefono2 = config['telefono2'] ?? this.telefono2;
          this.correo = config['correo'] ?? this.correo;
          this.facebookUrl = config['facebook_url'] ?? this.facebookUrl;
          this.instagramUrl = config['instagram_url'] ?? this.instagramUrl;
          this.youtubeUrl = config['youtube_url'] ?? this.youtubeUrl;
        }
      },
      error: (err) => {
        console.warn('No se pudo obtener configuración del backend:', err);
      }
    });
  }

  toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  cerrarMenu(): void {
    this.menuAbierto = false;
  }
}