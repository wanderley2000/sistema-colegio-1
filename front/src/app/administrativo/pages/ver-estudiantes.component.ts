import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudiantesService } from '../../services/estudiantes.service';

@Component({
  selector: 'app-ver-estudiantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-estudiantes.component.html',
  styleUrls: ['./ver-estudiantes.component.css'],
})
export class VerEstudiantesComponent implements OnInit {
  estudiantes: any[] = [];
  cargando = true;

  constructor(private estudianteService: EstudiantesService) {}

  ngOnInit() {
    this.estudianteService.obtenerEstudiantes().subscribe({
      next: (data) => {
        console.log('Estudiantes obtenidos:', data);
        this.estudiantes = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener estudiantes:', err);
        this.cargando = false;
      }
    });
  }
}