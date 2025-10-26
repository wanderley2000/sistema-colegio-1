import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-administrativo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './administrativo.component.html',
  styleUrls: ['./administrativo.component.css']
})
export class AdministrativoComponent {
  sidebarHidden = false;

  constructor(private authService: AuthService, private router: Router) {}

  toggleSidebar() {
    this.sidebarHidden = !this.sidebarHidden;
  }

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}