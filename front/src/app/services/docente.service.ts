import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DocenteService {
  private baseUrl = 'http://localhost:4000/api/docentes';

  constructor(private http: HttpClient) {}

  registrarDocente(data: FormData): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  obtenerDocente(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
}