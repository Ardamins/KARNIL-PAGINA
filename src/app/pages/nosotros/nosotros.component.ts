import { Component } from '@angular/core';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  templateUrl: './nosotros.component.html',
  styleUrl: './nosotros.component.css'
})
export class NosotrosComponent {
  // URL de la imagen de la empresa
  imagenEmpresa = 'assets/images/nosotros/nosotros.jpg';

  // URL del banner de contacto - 940x247
  bannerContacto = 'assets/images/nosotros/bannerNosotros.jpeg';

  valores = [
    { 
      titulo: 'Especialistas con años de experiencia', 
      descripcion: 'Disponemos de equipos expertos con mucha experiencia en el área textil a cargo del desarrollo de nuestra producción.' 
    },
    { 
      titulo: 'Compromiso', 
      descripcion: 'Siempre orientados hacia la total satisfacción de sus requerimientos aportando valor en su gestión empresarial.' 
    },
    { 
      titulo: 'Servicios de valor añadido', 
      descripcion: 'Rentabilizamos el tiempo de nuestros clientes con el cumplimiento de nuestros procesos en tiempo oportuno.' 
    },
    { 
      titulo: 'Experiencia del cliente', 
      descripcion: 'Nos aseguramos que la experiencia del uso de nuestros productos sea la adecuada tanto para clientes como para usuarios.' 
    }
  ];

  ofrecemos = [
    'Maquinaria de alta tecnología, la cual es constantemente actualizada según las necesidades del mercado.',
    'Control y supervisión de la alta calidad en cada proceso de producción.',
    'Personal altamente capacitado en la industria textil.',
    'Servicio excepcional de atención a los clientes según sus necesidades y política de entrega.'
  ];
}