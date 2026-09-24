import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';




@Injectable({ providedIn: 'root' })
export class TmpItemBudgetService {
  // Ajusta la URL base según tu entorno
  private baseUrl = `${environment.apiUrlqsa}/item-budget`;
  private baseUrlAPIQsamax = `${environment.apiUrlqsa}/`;

  constructor(private http: HttpClient) {}


  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }






  deleteExact(customer_code: string, art_code: string, date: string): Observable<any> {
    return this.http.delete(this.baseUrl, {
      params: { customer_code, art_code, date }
    });
  }

  // NUEVO MÉTODO PARA CARGAR EL EXCEL
  uploadExcel(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }



}