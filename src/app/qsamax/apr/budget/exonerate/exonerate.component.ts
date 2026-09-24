import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import * as XLSX from 'xlsx';

import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../OPL/purchase-requisition/dialogs/confirm-dialog.component';
import { ExonerateService } from './exonerate.service';

@Component({
  selector: 'app-exonerate',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatPaginatorModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule
  ],
  providers: [DatePipe],
  templateUrl: './exonerate.component.html',
  styleUrls: ['./exonerate.component.scss']
})
export class ExonerateComponent implements OnInit {
  displayedColumns: string[] = [
    'etiqueta', 
    'fecha', 
    'codigo_cuenta', 
    'cuenta', 
    'monto', 
    'fechatext', 
    'acciones'
  ];

  dataSource = new MatTableDataSource<any>([]);
  isLoading = true;
  form!: FormGroup;

  @ViewChild(MatPaginator) set paginator(mp: MatPaginator) {
    if (mp) {
      this.dataSource.paginator = mp;
    }
  }

  constructor(
    private service: ExonerateService, 
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  applyFilter(event: Event, clear: boolean = false): void {
    let filterValue = '';
    if (!clear && event.target) {
      filterValue = (event.target as HTMLInputElement).value;
    }
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        setTimeout(() => {
          if (this.paginator) {
            this.dataSource.paginator = this.paginator;
          }
        });
        this.isLoading = false;
      },
      error: () => {
        this.snackBar.open('Error al cargar datos', 'Cerrar', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  exportToExcel(): void {
    const worksheet = XLSX.utils.json_to_sheet(this.dataSource.filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Exoneradas');
    XLSX.writeFile(workbook, 'reporte_exoneradas.xlsx');
  }

  deleteRow(row: any): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title: 'Eliminar registro',
        message: `¿Estás seguro de eliminar el registro con etiqueta ${row.etiqueta}, cuenta ${row.codigo_cuenta} y fecha ${row.fecha}?`,
        requiresComment: false,
        isDestructive: true
      }
    });

    dialogRef.afterClosed().subscribe((result: { confirmed: boolean } | undefined) => {
      if (!result?.confirmed) return;

      // Nota: Asegúrate de que tu servicio deleteExact en el backend reciba estos mismos 3 parámetros
      this.service.deleteExact(row.etiqueta, row.codigo_cuenta, row.fecha).subscribe({
        next: () => {
          this.snackBar.open('Registro eliminado correctamente', 'Cerrar', { duration: 3000 });
          this.loadData();
        },
        error: () => this.snackBar.open('Error al eliminar el registro', 'Cerrar', { duration: 3000 })
      });
    });
  }

  
  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.isLoading = true;
      this.service.uploadExcel(file).subscribe({
        next: (res: any) => {
          this.snackBar.open(res.message || 'Carga masiva exitosa', 'Cerrar', { duration: 4000 });
          this.loadData();
        },
        error: (err) => {
          console.error('Error al subir el archivo:', err);
          this.snackBar.open('Error al procesar el archivo Excel', 'Cerrar', { duration: 3000 });
          this.isLoading = false;
        }
      });
    }
    event.target.value = '';
  }

  downloadTemplate(): void {
    const templateData = [
      { 
        etiqueta: 'EXO-2026', 
        fecha: '2026-09-09', 
        codigo_cuenta: 'CTA-001', 
        cuenta: 'Cuenta Ejemplo', 
        monto: 282664.91, 
        fechatext: '2026-09-09' 
      }
    ];
    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Plantilla Exoneradas');
    XLSX.writeFile(workbook, 'plantilla_exoneradas.xlsx');
  }
}