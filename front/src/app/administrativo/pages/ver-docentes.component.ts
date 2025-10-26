import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocenteService } from '../../services/docente.service';

@Component({
  selector: 'app-ver-docentes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-docentes.component.html',
  styleUrls: ['./ver-docentes.component.css'],
})
export class VerDocentesComponent implements OnInit {
  docentes: any[] = [];
  cargando = true;

  constructor(private docenteService: DocenteService) {}

  ngOnInit() {
    this.docenteService.obtenerDocente().subscribe({
      next: (data) => {
        console.log('Docentes obtenidos:', data);
        this.docentes = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener docentes:', err);
        this.cargando = false;
      }
    });
  }
}