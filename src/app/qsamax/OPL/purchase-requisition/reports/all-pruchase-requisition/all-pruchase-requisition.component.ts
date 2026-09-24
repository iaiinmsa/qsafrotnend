// all-pruchase-requisition.component.ts
import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';


import { lastValueFrom, map, Observable, startWith } from 'rxjs';
import { PurchaseRequisitionService } from '../../purchase-requisition.service';
import { User } from '../../../../../models/auth.interfaces';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

// Interfaz para la fila de la tabla
interface PurchaseReqRow {
  numero: number;
  estado: string;
  usuario: string;
  fecha: string;
  comentario: string;
  usoEspecifico: string;
  items: number; // cantidad de artículos
  detalles: any[]; // guardamos detalles para exportación o vista
}

@Component({
  selector: 'app-all-pruchase-requisition',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatInputModule,
    MatSlideToggleModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatAutocompleteModule
  ],
  templateUrl: './all-pruchase-requisition.component.html',
  styleUrls: ['./all-pruchase-requisition.component.scss'],
})
export class AllPruchaseRequisitionComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'numero',
    'estado',
    'usuario',
    'fecha',
    'comentario',
    'usoEspecifico',
    'items',
    'acciones',
  ];

  dataSource = new MatTableDataSource<PurchaseReqRow>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  form: FormGroup;
  isLoading = false;

   userSearchControl = new FormControl('');
  // Lista completa de usuarios
  allUsers: User[] = [];
  // Observable con los usuarios filtrados
  filteredUsers$!: Observable<User[]>;

  // Opciones para el select de tipo de vista
  tiposVista = [
    { value: 'pendientes_revisar_jefe', label: 'Pendientes revisar (Jefe)' },
    { value: 'pendientes_autorizar', label: 'Pendientes autorizar' },
    { value: 'pendientes_aprobar', label: 'Pendientes aprobar' },
    { value: 'mis_solicitudes', label: 'Mis solicitudes' },
    { value: 'uso_especifico', label: 'Uso específico' },
    { value: 'pendientes_finalizar', label: 'Pendientes finalizar' },
  ];

  constructor(
    private fb: FormBuilder,
    private reportesService: PurchaseRequisitionService ,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      tipoVista: ['pendientes_revisar_jefe'],
      usuarioParam: [''],
      isHistorial: [false],
    });
  }

  ngOnInit(): void {
   // this.cargarDatos();
   this.cargarUsuarios(); // carga inicial de usuarios
    this.inicializarFiltroUsuarios();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  async cargarUsuarios(): Promise<void> {
    try {
      const users = await lastValueFrom(this.reportesService.getcargarUsuarios());
      this.allUsers = users;
    } catch (error) {
      this.snackBar.open('Error al cargar los usuarios', 'Cerrar', { duration: 3000 });
    }
  }



  async cargarDatos(): Promise<void> {
    this.isLoading = true;
    const { tipoVista, usuarioParam, isHistorial } = this.form.value;

    console.log('Cargando datos con:', { tipoVista, usuarioParam, isHistorial });

    

    try {
     const data = await lastValueFrom(
      this.reportesService.getBandejaTareas(
        tipoVista,
        usuarioParam ,
        usuarioParam || '',   // string (vacío si no se proporciona)
        isHistorial           // boolean
      )
    );
    




      // Transformamos la respuesta agrupada a filas planas
      this.dataSource.data = data.map((solicitud: any) => ({
        numero: solicitud.numero,
        estado: solicitud.estado,
        usuario: solicitud.usuario,
        fecha: solicitud.fecha,
        comentario: solicitud.comentario || '',
        usoEspecifico: solicitud.usoEspecifico || '',
        items: solicitud.detalles?.length || 0,
        detalles: solicitud.detalles || [],
      }));

      if (this.paginator) {
        this.paginator.firstPage();
      }
    } catch (error) {
      this.snackBar.open('Error al cargar los datos', 'Cerrar', { duration: 3000 });
      this.dataSource.data = [];
    } finally {
      this.isLoading = false;
    }
  }




  private inicializarFiltroUsuarios(): void {
    this.filteredUsers$ = this.userSearchControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || ''))
    );
  }


    private _filter(value: string): User[] {
    const filterValue = value.toLowerCase();
    return this.allUsers.filter(user =>
      user.name.toLowerCase().includes(filterValue) ||
      user.email.toLowerCase().includes(filterValue)
    );
  }


 onUserSelected(event: MatAutocompleteSelectedEvent): void {
  const email = event.option.value as string;
  console.log('Usuario seleccionado:', email);
  this.form.get('usuarioParam')?.setValue(email);
  this.userSearchControl.setValue(email, { emitEvent: false });
}



  limpiarUsuario(): void {
    this.userSearchControl.setValue('', { emitEvent: false });
    this.form.get('usuarioParam')?.setValue('');
    // Vuelve a mostrar todos los usuarios
    this.filteredUsers$ = this.userSearchControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || ''))
    );
  }



    
  

  exportToExcel(): void {
    // Implementa aquí la exportación (usa una librería como xlsx o un servicio)
    // Ejemplo simple: generar CSV
    const rows = this.dataSource.data;
    if (rows.length === 0) {
      this.snackBar.open('No hay datos para exportar', 'Cerrar', { duration: 2000 });
      return;
    }

    // Crear contenido CSV
    const headers = this.displayedColumns.filter(c => c !== 'acciones').join(';');
    const csvRows = rows.map(row =>
      [row.numero, row.estado, row.usuario, row.fecha, row.comentario, row.usoEspecifico, row.items].join(';')
    );
    const csvContent = [headers, ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `reporte_solicitudes_${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
    this.snackBar.open('Archivo exportado', 'Cerrar', { duration: 2000 });
  }


}