import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-crear-usuario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './crear-usuario.Component.html',
})
export class CrearUsuarioComponent {
  nombre = '';
  correo = '';
  password = '';
  rol = 'administrativo';
  mensaje = '';

  roles = ['administrativo', 'docente', 'estudiante'];

  constructor(private usuariosService: UsuariosService) {}

  crearUsuario() {
    if (!this.nombre || !this.correo || !this.password || !this.rol) {
      this.mensaje = 'Todos los campos son obligatorios';
      return;
    }

    this.usuariosService.crearUsuario({
      nombre: this.nombre,
      correo: this.correo,
      password: this.password,
      rol: this.rol
    }).subscribe({
      next: res => {
        this.mensaje = 'Usuario creado correctamente';
        this.nombre = '';
        this.correo = '';
        this.password = '';
        this.rol = 'administrativo';
      },
      error: err => {
        console.error(err);
        this.mensaje = 'Error al crear usuario';
      }
    });
  }
}