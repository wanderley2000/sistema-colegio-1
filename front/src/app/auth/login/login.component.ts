import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

login() {
  this.errorMessage = '';
  if (!this.email || !this.password) {
    this.errorMessage = 'Ingrese correo y contraseña';
    return;
  }

  this.authService.login(this.email, this.password).subscribe({
    next: (res) => {
      this.authService.saveToken(res.token);
      this.authService.saveRol(res.rol);
      localStorage.setItem('nombre', res.nombre);

      if (res.rol === 'administrativo') {
        this.router.navigate(['/administrativo']);
      } else {
        this.router.navigate(['/']);
      }
    },
    error: (err) => {
      this.errorMessage = err.error?.message || 'Error al iniciar sesión';
    }
    });
  }
}