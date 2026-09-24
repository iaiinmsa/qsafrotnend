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
import { TmpItemBudgetService } from './tmp_item_budget.service';






@Component({
  selector: 'app-tmp_item_budget',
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
  templateUrl: './tmp_item_budget.component.html',
  styleUrls: ['./tmp_item_budget.component.scss']
})
export class TmpItemBudgetComponent implements OnInit {
  displayedColumns: string[] = [
  'date', 
  'customer_code', 
  'customer_name', 
  'labels', 
  'art_code', 
  'amount', 
  'clasification', 
  'amount_dol', 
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
    private service:  TmpItemBudgetService, 
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}


  ngOnInit(): void {
    // Inicializamos el formulario para el filtro de fechas
 

    this.loadData();
  }




  // Método para filtrar la tabla en tiempo real
  applyFilter(event: Event, clear: boolean = false): void {
    let filterValue = '';
    
    // Si no estamos limpiando el filtro, tomamos el valor del input
    if (!clear && event.target) {
      filterValue = (event.target as HTMLInputElement).value;
    }

    // Aplicamos el filtro al dataSource
    this.dataSource.filter = filterValue.trim().toLowerCase();

    // Reiniciamos a la primera página si hay paginador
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
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Costos Indirectos');
    XLSX.writeFile(workbook, 'reporte_costos_indirectos.xlsx');
  }



deleteRow(row: any): void {
  const dialogRef = this.dialog.open(ConfirmDialogComponent, {
    width: '380px',
    data: {
      title: 'Eliminar relación',
      message: `¿Estás seguro de eliminar la relación del artículo ${row.art_code} con la etiqueta ${row.customer_code} y la fecha ${row.date}? Esta acción no se puede deshacer.`,
      requiresComment: false,
      isDestructive: true
    }
  });


  

  dialogRef.afterClosed().subscribe((result: { confirmed: boolean; comentario: string } | undefined) => {
    // Si canceló, result es undefined
    if (!result?.confirmed) return;

    this.service.deleteExact(row.customer_code, row.art_code,  row.date ).subscribe({
      next: () => {
        this.snackBar.open('Registro eliminado correctamente', 'Cerrar', { duration: 3000 });
        this.loadData();
      },
      error: () => this.snackBar.open('Error al eliminar el registro', 'Cerrar', { duration: 3000 })
    });
  });
}

  // Agrega este método dentro de tu clase TmpArtaccountComponent:

onFileSelected(event: any): void {
  const file: File = event.target.files[0];
  if (file) {
    this.isLoading = true;
    this.service.uploadExcel(file).subscribe({
      next: (res: any) => {
        this.snackBar.open(res.message || 'Carga masiva exitosa', 'Cerrar', { duration: 4000 });
        this.loadData(); // Recargamos la tabla automáticamente
      },
      error: (err) => {
        console.error('Error al subir el archivo:', err);
        this.snackBar.open('Error al procesar el archivo Excel', 'Cerrar', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }
  // Limpiar el input para permitir subir el mismo archivo si es necesario
  event.target.value = '';
}


downloadTemplate(): void {
  const templateData = [
    { 
      date: '2026-09-09', 
      customer_code: '57', 
      customer_name: 'Grupo de Inversiones Forza S de R.L.', 
      labels: '001/0E/25', 
      art_code: 'T0100', 
      amount: 282664.91, 
      clasification: '2026-09-09', 
      amount_dol: 10801.11 
    }
  ];
  const worksheet = XLSX.utils.json_to_sheet(templateData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Plantilla Presupuesto');
  XLSX.writeFile(workbook, 'plantilla_item_budget.xlsx');
}




}