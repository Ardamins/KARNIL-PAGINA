import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// Datos globales de contacto/redes: primero se intenta obtener desde la API
// (tabla `configuracion`), y si falla se usa el fallback de environment.ts
@Injectable({ providedIn: 'root' })
export class ConfiguracionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/configuracion`;

  obtener(): Observable<{ [clave: string]: string }> {
    return this.http.get<{ [clave: string]: string }>(this.apiUrl);
  }
}
