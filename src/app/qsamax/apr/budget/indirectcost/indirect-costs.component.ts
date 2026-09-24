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
import { IndirectCostsService } from './indirect-costs.service';
import { IndirectCostsFormComponent } from './indirect-costs-form.component';
import { MatDialog } from '@angular/material/dialog';




@Component({
  selector: 'app-indirect-costs',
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
  templateUrl: './indirect-costs.component.html',
  styleUrls: ['./indirect-costs.component.scss']
})
export class IndirectCostsComponent implements OnInit {
  displayedColumns: string[] = ['etiqueta', 'fecha', 'costos', 'fechatext', 'acciones'];
  dataSource = new MatTableDataSource<any>([]);
  isLoading = true;
  form!: FormGroup;



  @ViewChild(MatPaginator) set paginator(mp: MatPaginator) {
  if (mp) {
    this.dataSource.paginator = mp;
  }
}


  constructor(
    private service: IndirectCostsService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}


  ngOnInit(): void {
    // Inicializamos el formulario para el filtro de fechas
    this.form = this.fb.group({
      startDate: [null],
      endDate: [null]
    });

    this.loadData();
  }


  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        
        // Configuramos el filtro personalizado para rangos de fecha y búsqueda de texto
        this.dataSource.filterPredicate = this.getCustomFilter();
        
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

  
  // Filtro inteligente: Busca texto general y aplica el rango de fechas
  getCustomFilter() {
    return (data: any, filter: string): boolean => {
      const searchString = JSON.parse(filter);
      
      // Filtro de texto (etiqueta o fechatext)
      const textMatch = data.etiqueta.toLowerCase().includes(searchString.text) || 
                        data.fechatext.toLowerCase().includes(searchString.text);

      // Filtro de fechas
      let dateMatch = true;
      if (searchString.start && searchString.end) {
        const rowDate = new Date(data.fecha).getTime();
        const start = new Date(searchString.start).getTime();
        const end = new Date(searchString.end).getTime();
        dateMatch = rowDate >= start && rowDate <= end;
      }

      return textMatch && dateMatch;
    };
  }

  applyFilter(): void {
    const textValue = this.form.get('searchText')?.value || '';
    const startValue = this.form.get('startDate')?.value;
    const endValue = this.form.get('endDate')?.value;

    const filterObj = {
      text: textValue.trim().toLowerCase(),
      start: startValue ? this.datePipe.transform(startValue, 'yyyy-MM-dd') : null,
      end: endValue ? this.datePipe.transform(endValue, 'yyyy-MM-dd') : null
    };

    // Pasamos el objeto como string para que Angular Material lo procese
    this.dataSource.filter = JSON.stringify(filterObj);

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  exportToExcel(): void {
    const worksheet = XLSX.utils.json_to_sheet(this.dataSource.filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Costos Indirectos');
    XLSX.writeFile(workbook, 'reporte_costos_indirectos.xlsx');
  }

  deleteRow(row: any): void {
    if (confirm(`¿Estás seguro de eliminar el registro ${row.etiqueta}?`)) {
      this.service.deleteExact(row.etiqueta, row.fecha, Number(row.costos)).subscribe({
        next: () => {
          this.snackBar.open('Registro eliminado', 'Cerrar', { duration: 3000 });
          this.loadData(); // Recargamos la tabla
        },
        error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
      });
    }
  }



// Agrega este método dentro de tu clase principal:
openAddModal(): void {
  const dialogRef = this.dialog.open(IndirectCostsFormComponent, {
    width: '500px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.loadData(); // Recarga la tabla si se guardó un registro con éxito
    }
  });
}



}