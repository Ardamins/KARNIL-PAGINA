import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  telefono1 = environment.telefono1;
  telefono2 = environment.telefono2;
  correo = environment.correo;
  facebookUrl = environment.facebookUrl;
  instagramUrl = environment.instagramUrl;
  youtubeUrl = environment.youtubeUrl;
  anioActual = new Date().getFullYear();
}