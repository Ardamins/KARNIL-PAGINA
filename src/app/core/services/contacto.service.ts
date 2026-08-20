import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContactoRequest, ContactoResponse } from '../models/contacto.model';

@Injectable({ providedIn: 'root' })
export class ContactoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/contacto`;

  enviar(datos: ContactoRequest): Observable<ContactoResponse> {
    return this.http.post<ContactoResponse>(this.apiUrl, datos);
  }
}
