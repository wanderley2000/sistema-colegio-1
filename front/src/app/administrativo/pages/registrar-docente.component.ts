import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocenteService } from '../../services/docente.service';

@Component({
  selector: 'registrar-docente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-docente.component.html',
  styleUrls: ['./registrar-docente.component.css'],
})
export class RegistrarDocenteComponent {
  docente = {
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    segundoApellido: '',
    tipoDocumento: '',
    numeroDocumento: '',
    fechaNacimiento: '',
    tipoSangre: '',
    direccion: '',
    correo: '',
    celular:'',
    contacto2:'',
    celularContacto2:'',
    eps:'',
    fondoPension:'',
    fondoCesantias:'',
    arl:'',
    ccf:'',
    tipoContrato:'',
    cantHoras:''
  };

  imagenArchivo: File | null = null;

  mensaje = '';
  cargando = false;

  constructor(private docenteService: DocenteService) {}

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

    for (const key in this.docente) {
      formData.append(key, this.docente[key as keyof typeof this.docente] ?? '');
    }

    if (this.imagenArchivo) {
      formData.append('imagen', this.imagenArchivo, this.imagenArchivo.name);
    }

    this.docenteService.registrarDocente(formData).subscribe({
      next: () => {
        this.mensaje = 'Docente registrado correctamente.';
        this.resetFormulario();
      },
      error: (err) => {
        console.error(err);
        this.mensaje = 'Error al registrar el docente.';
      },
      complete: () => {
        this.cargando = false;
      },
    });
  }

  resetFormulario() {
    this.docente = {
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    segundoApellido: '',
    tipoDocumento: '',
    numeroDocumento: '',
    fechaNacimiento: '',
    tipoSangre: '',
    direccion: '',
    correo: '',
    celular:'',
    contacto2:'',
    celularContacto2:'',
    eps:'',
    fondoPension:'',
    fondoCesantias:'',
    arl:'',
    ccf:'',
    tipoContrato:'',
    cantHoras:''
    };
    this.imagenArchivo = null;
  }
}