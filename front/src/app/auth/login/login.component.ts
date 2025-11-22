import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [CommonModule, FormsModule], // <-- IMPORTANTE
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage: string | null = null;

  constructor(private authService: AuthService, private router: Router) {
    console.log('LoginComponent initializado');
  }

  login() {
    console.log('Intentando iniciar sesión...');

    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Respuesta recibida:', response);

        this.authService.saveToken(response.token);
        this.authService.saveRol(response.rol);
        localStorage.setItem('nombre', response.nombre);

        if (response.rol === 'estudiante') {
          this.router.navigate(['/estudiante']);
        } else if (response.rol === 'administrativo') {
          this.router.navigate(['/administrativo']);
        } else if (response.rol === 'docente') {
          this.router.navigate(['/docente']);}
        else {
          this.errorMessage = 'Rol no autorizado';
        }
      },
      error: (err) => {
        console.error('Error al iniciar sesión:', err);
        this.errorMessage = 'Correo o contraseña incorrecta';
      },
    });
  }
}