import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstudiantesService } from '../../services/estudiantes.service';

@Component({
  selector: 'registrar-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-estudiante.component.html',
  styleUrls: ['./registrar-estudiante.component.css'],
})
export class RegistrarEstudianteComponent {
  estudiante = {
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    segundoApellido: '',
    tipoDocumento: '',
    numeroDocumento: '',
    fechaNacimiento: '',
    eps: '',
    tipoSangre: '',
    grado: '',
    direccion: '',
    correo: '',
    acudiente: '',
    celularAcudiente: '',
  };

  imagenArchivo: File | null = null;

  mensaje = '';
  cargando = false;

  constructor(private estudiantesService: EstudiantesService) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.imagenArchivo = input.files[0];
    }
  }

  registrar() {
    this.cargando = true;
    this.mensaje = '';

    const formData = new FormData();

    for (const key in this.estudiante) {
      formData.append(key, this.estudiante[key as keyof typeof this.estudiante] ?? '');
    }

    if (this.imagenArchivo) {
      formData.append('imagen', this.imagenArchivo, this.imagenArchivo.name);
    }

    this.estudiantesService.registrarEstudiante(formData).subscribe({
      next: () => {
        this.mensaje = 'Estudiante registrado correctamente.';
        this.resetFormulario();
      },
      error: (err) => {
        console.error(err);
        this.mensaje = 'Error al registrar el estudiante.';
      },
      complete: () => {
        this.cargando = false;
      },
    });
  }

  resetFormulario() {
    this.estudiante = {
      primerNombre: '',
      segundoNombre: '',
      primerApellido: '',
      segundoApellido: '',
      tipoDocumento: '',
      numeroDocumento: '',
      fechaNacimiento: '',
      eps: '',
      tipoSangre: '',
      grado: '',
      direccion: '',
      correo: '',
      acudiente: '',
      celularAcudiente: '',
    };
    this.imagenArchivo = null;
  }
}