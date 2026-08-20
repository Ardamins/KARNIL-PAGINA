import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactoService } from '../../core/services/contacto.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent {
  private fb = inject(FormBuilder);
  private contactoService = inject(ContactoService);

  telefono1 = environment.telefono1;
  telefono2 = environment.telefono2;
  correo = environment.correo;

  enviando = false;
  enviadoConExito = false;
  errorEnvio = false;

  formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(150)]],
    correo: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    telefono: ['', [Validators.maxLength(30)]],
    asunto: ['', [Validators.required, Validators.maxLength(200)]],
    mensaje: ['', [Validators.required, Validators.maxLength(2000)]]
  });

  campoInvalido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  enviar(): void {
    this.enviadoConExito = false;
    this.errorEnvio = false;

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.enviando = true;

    this.contactoService.enviar(this.formulario.getRawValue()).subscribe({
      next: () => {
        this.enviando = false;
        this.enviadoConExito = true;
        this.formulario.reset();
      },
      error: () => {
        this.enviando = false;
        this.errorEnvio = true;
      }
    });
  }
}