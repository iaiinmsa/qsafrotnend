import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';




@Injectable({ providedIn: 'root' })
export class TmpArtAccountService {
  // Ajusta la URL base según tu entorno
  private baseUrl = `${environment.apiUrlqsa}/art-account`;
  private baseUrlAPIQsamax = `${environment.apiUrlqsa}/`;

  constructor(private http: HttpClient) {}


  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }






  deleteExact(art_code: string, account_code: string): Observable<any> {
    return this.http.delete(this.baseUrl, {
      params: { art_code, account_code }
    });
  }

  // NUEVO MÉTODO PARA CARGAR EL EXCEL
  uploadExcel(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }



}