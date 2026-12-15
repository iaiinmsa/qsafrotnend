import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { BehaviorSubject, Observable, map, startWith } from 'rxjs';
import { ClockinsReportService } from './clockins-report.service';
import { MarcajeResumen } from '../../models/MarcajeResumen.model';

@Component({
  selector: 'app-clockins-report',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTableModule,
    MatPaginatorModule,
  ],
  templateUrl: './clockins-report.component.html',
})
export class ClockinsReportComponent implements OnInit {
  private fb = inject(FormBuilder);
  private clockinsService = inject(ClockinsReportService);

  form: FormGroup;
  isLoading = false;

  displayedColumns: string[] = [
    'fecha',
    'emp_code',
    'nombre',
    'primera_entrada',
    'ultima_salida',
    'total_marcajes',
    'tiempo_total',
    'detalle_horas',
    'estado',
  ];

  dataSource = new MatTableDataSource<MarcajeResumen>([]);
  @ViewChild(MatPaginator) set paginator(pager: MatPaginator) {
    if (pager) this.dataSource.paginator = pager;
  }

  // Lista de empleados (puedes poblarla desde tu servicio de empleados)
  private employeesList: { codigo: string; nombre: string }[] = [];
  private searchSubject = new BehaviorSubject<string>('');
  filteredEmployees$: Observable<{ codigo: string; nombre: string }[]>;

  constructor() {
    const hoy = new Date();
    const hace15Dias = new Date();
    hace15Dias.setDate(hoy.getDate() - 15);

    this.form = this.fb.group({
      employee_code: [''],
      start_date: [hace15Dias],
      end_date: [hoy],
    });

    this.filteredEmployees$ = this.searchSubject.pipe(
      startWith(''),
      map((term) => this.filtrarEmpleados(term))
    );
  }

  ngOnInit(): void {
    this.cargarReporte();
  }

  private filtrarEmpleados(term: string): { codigo: string; nombre: string }[] {
    const q = term.toLowerCase().trim();
    if (!q) return this.employeesList;
    return this.employeesList.filter(
      (e) => e.codigo.toLowerCase().includes(q) || e.nombre.toLowerCase().includes(q)
    );
  }

  onEmployeeSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchSubject.next(value);
  }

  onEmployeeSelected(): void {
    this.cargarReporte();
  }

  cargarReporte(): void {
    const { start_date, end_date, employee_code } = this.form.value;
    const desde = this.formatearFecha(start_date);
    const hasta = this.formatearFecha(end_date);

    this.isLoading = true;
    this.clockinsService.getResumenMarcajes(desde, hasta, employee_code).subscribe({
      next: (data) => {
        this.dataSource.data = data;
        // Si aún no tienes lista externa, extrae los códigos únicos de los propios marcajes
        if (this.employeesList.length === 0) {
  const mapa = new Map<string, string>();
  data.forEach((d) => mapa.set(d.emp_code, d.nombre));
  this.employeesList = Array.from(mapa.entries()).map(([codigo, nombre]) => ({
    codigo,
    nombre,
  }));
  this.searchSubject.next('');
}
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  limpiarFiltros(): void {
    const hoy = new Date();
    const hace15Dias = new Date();
    hace15Dias.setDate(hoy.getDate() - 15);
    this.form.patchValue({
      employee_code: '',
      start_date: hace15Dias,
      end_date: hoy,
    });
    this.cargarReporte();
  }

  exportToExcel(): void {
    const { start_date, end_date } = this.form.value;
    this.clockinsService.exportarExcel(
      this.dataSource.data,
      this.formatearFecha(start_date),
      this.formatearFecha(end_date)
    );
  }

  private formatearFecha(fecha: Date | string): string {
    if (!fecha) return '';
    const d = new Date(fecha);
    return d.toISOString().split('T')[0];
  }
}