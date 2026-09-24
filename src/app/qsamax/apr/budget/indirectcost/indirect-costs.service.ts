import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';



@Injectable({ providedIn: 'root' })
export class IndirectCostsService {
  // Ajusta la URL base según tu entorno
  private baseUrl = `${environment.apiUrlqsa}/indirect-costs`;
  private baseUrlAPIQsamax = `${environment.apiUrlqsa}/`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  // Método de borrado que creamos en el backend con la llave compuesta
  deleteExact(etiqueta: string, fecha: string, costos: number): Observable<any> {
    return this.http.delete(this.baseUrl, {
      params: { etiqueta, fecha, costos: costos.toString() }
    });
  }


  getLabels(): Observable<any[]> {
    return this.http.get<any[]>( `${environment.apiUrlqsa}/label/ops`);
  }

  create(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, data);
  }


}