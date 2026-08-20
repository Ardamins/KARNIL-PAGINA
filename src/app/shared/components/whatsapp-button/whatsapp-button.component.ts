import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';

// Numero configurable de WhatsApp (formato internacional, sin '+')
// Editar en: src/environments/environment.ts -> whatsappNumero
const WHATSAPP_NUMERO = environment.whatsappNumero;
const WHATSAPP_MENSAJE = 'Hola, quisiera más información sobre sus productos textiles publicitarios.';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.css'
})
export class WhatsappButtonComponent {
  enlaceWhatsapp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;
}