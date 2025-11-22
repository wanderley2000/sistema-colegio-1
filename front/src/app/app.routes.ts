import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AdministrativoComponent } from './administrativo/administrativo.component';
import { EstudianteComponent } from './estudiante/estudiante.component';
import {DocenteComponent} from './docente/docente.component';
import { AuthGuard } from './guards/auth.guard';

import { CrearUsuarioComponent } from './administrativo/pages/crear-usuario.component';
import { RegistrarEstudianteComponent } from './administrativo/pages/registrar-estudiante.component';
import { RegistrarDocenteComponent } from './administrativo/pages/registrar-docente.component';
//import { AsignarGruposComponent } from './administrativo/pages/asignar-grupos.component';
import { VerDocentesComponent } from './administrativo/pages/ver-docentes.component';
import { VerEstudiantesComponent } from './administrativo/pages/ver-estudiantes.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'logout', component: LoginComponent },
  {
    path: 'administrativo',
    component: AdministrativoComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'crear-usuario', component: CrearUsuarioComponent },
      { path: 'registrar-estudiante', component: RegistrarEstudianteComponent },
      { path: 'registrar-docente', component: RegistrarDocenteComponent },
      //{ path: 'asignar-grupos', component: AsignarGruposComponent },
      { path: 'ver-docentes', component: VerDocentesComponent },
      { path: 'ver-estudiantes', component: VerEstudiantesComponent },
      { path: '', redirectTo: 'crear-usuario', pathMatch: 'full' },
    ],
  },

  {
    path: 'estudiante',
    component: EstudianteComponent,
    canActivate: [AuthGuard],

    children: [{ path: 'view-estudiante', component: EstudianteComponent }],
  },

    {
    path: 'docente',
    component: DocenteComponent,
    canActivate: [AuthGuard],

    children: [{ path: 'view-docente', component: DocenteComponent }],
  },
  { path: '**', redirectTo: '/login' },
];
