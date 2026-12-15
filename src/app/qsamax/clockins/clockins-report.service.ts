import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as XLSX from 'xlsx';


import { environment } from '../../../environments/environment';
import { MarcajeResumen } from '../../models/MarcajeResumen.model';



@Injectable({
  providedIn: 'root',
})
export class ClockinsReportService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrlqsa}/clockins`;

  getResumenMarcajes(desde: string, hasta: string, empCode?: string): Observable<MarcajeResumen[]> {
    let params = new HttpParams().set('desde', desde).set('hasta', hasta);
    if (empCode && empCode.trim() !== '') {
      params = params.set('emp_code', empCode.trim());
    }
    return this.http.get<MarcajeResumen[]>(`${this.apiUrl}/reporte`, { params });
  }

  exportarExcel(datos: MarcajeResumen[], desde: string, hasta: string): void {
    const filasFormateadas = datos.map((row) => ({
      'Código Empleado': row.emp_code,
      'Fecha': row.fecha,
      'Primera Entrada': row.primera_entrada,
      'Última Salida': row.ultima_salida,
      'Total Marcajes': row.total_marcajes,
      'Tiempo Total': row.tiempo_total,
      'Detalle de Horas': row.detalle_horas,
      'Estado': Number(row.total_marcajes) === 1 ? 'Incompleto (1 marcaje)' : 'Completo',
    }));

    const worksheet = XLSX.utils.json_to_sheet(filasFormateadas);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Marcaciones');
    XLSX.writeFile(workbook, `Reporte_Marcaciones_${desde}_al_${hasta}.xlsx`);
  }
}