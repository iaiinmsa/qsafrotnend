import { animate, state, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit  ,ViewChild  } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { requestHeader } from './interfaces/requestHeader';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginator } from '@angular/material/paginator';
import * as XLSX from 'xlsx';
import { PurchaseRequisitionService } from './purchase-requisition.service';
import { StorageService } from '../../../authentication/storage.service';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { ConfirmDialogComponent } from './dialogs/confirm-dialog.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { VistaConfig } from '../../../models/DepartmentManagerResponse';


@Component({
  selector: 'app-purchase-requisition',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MaterialModule,
    MatTabsModule,
    MatSlideToggleModule,
    FormsModule
  ],
  
  templateUrl: './purchase-requisition.component.html',// Asegúrate de que el nombre coincida exactamente
  styleUrls: ['./purchase-requisition.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' /*, overflow: 'hidden' */})),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4,0.0,0.2,1)'))
    ])
  ]
})
export class PurchaseRequisitionComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['numero', 'estado', 'usuario', 'fecha', 'comentario',  'usoEspecifico','acciones' ];
  displayedColumnsDetail: string[] = ['articulo', 'descripcion', 'cantidad', 'unidad' ,  'etiquetas'];

  dataSource = new MatTableDataSource<requestHeader>();
  selectedRequest: requestHeader | null = null;
  loading = false;
  currentUserEmail: string | null = null; 
  vistaActual: string = 'uso_especifico';
  permisoConfirmado: boolean = false; // ✅ Nueva variable para controlar la UI
  rolesUsuario: string[] = []; // Inicialmente vacío
  verHistorial: boolean = false;
  contadores: Record<string, number> = {};
  etapaActiva: string | null = null;
private textoBusqueda = '';




@ViewChild(MatPaginator) paginator!: MatPaginator;


readonly ETAPAS_FILTRO = [
  { key: 'emitido',          label: 'Emitidas',        estadoIds: [0],          color: '#546e7a' },
  { key: 'solicitadototal',  label: 'Solicitada',      estadoIds: [6, 7, 8],    color: '#e65100' },
  { key: 'revisadoUsototal', label: 'Por Revisar USO', estadoIds: [6, 8],       color: '#e65100' },
  { key: 'revisadoOpltotal', label: 'Por Revisar OPL', estadoIds: [6, 7],       color: '#e65100' },
  { key: 'aceptado',         label: 'Crear OC',        estadoIds: [1],          color: '#2e7d32' },
  { key: 'detenidas',        label: 'Detenidas',       estadoIds: [10, 11, 12], color: '#c62828' },
];


readonly VISTAS_CONFIG: VistaConfig[] = [
    { id: 'uso_especifico',          labelTab: 'Revisión (Uso)',  rolRequerido: 'Soliuso',        estadoAprobar: 7, estadoRechazar: 10 },
    { id: 'pendientes_revisar_jefe', labelTab: 'Revisión (Jefe)', rolRequerido: 'SoliJefe',       estadoAprobar: 6, estadoRechazar: 11 },
    { id: 'pendientes_autorizar',    labelTab: 'Revisión (OPL)',   rolRequerido: 'Soliauto',       estadoAprobar: 8, estadoRechazar: 12 },
    { id: 'pendientes_aprobar',      labelTab: 'Por Aprobar',     rolRequerido: 'Soliapro',       estadoAprobar: 9, estadoRechazar: 13 },
     { id: 'pendientes_finalizar',      labelTab: 'Jefe Compras',     rolRequerido: 'Solijefecompras',       estadoAprobar: 5,  },
    { id: 'mis_solicitudes',         labelTab: 'Mis Solicitudes', rolRequerido: 'missolicitudes'  } // Sin estados
  ];
  


  constructor(
    private http: HttpClient,
    public dialog: MatDialog,
    private snackBar: MatSnackBar,
    private requisitionService: PurchaseRequisitionService,
    private storageService: StorageService,
    private router: Router,
  ) {}

 
  


  ngOnInit(): void {
    this.currentUserEmail = this.storageService.getEmail();
    this.rolesUsuario = this.storageService.getUserRoles() || [];

     const vistaInicial = this.VISTAS_CONFIG.find(vista => this.tieneRol(vista.rolRequerido));

    if (!this.currentUserEmail || !vistaInicial /* !this.tieneAccesoModulo*/) {
      console.warn('Acceso denegado: El usuario no tiene los roles específicos de esta pantalla.');
      this.permisoConfirmado = false; // Bloqueamos la vista
      return; 
    }

    this.permisoConfirmado = true; // ✅ Acceso validado correctamente
    this.vistaActual = vistaInicial.id;


    this.dataSource.filterPredicate = (row: requestHeader) => {
  const etapa = this.ETAPAS_FILTRO.find(e => e.key === this.etapaActiva);
  const coincideEtapa = !etapa || etapa.estadoIds.includes(row.estadoId);

  const coincideTexto = !this.textoBusqueda ||
    `${row.numero} ${row.comentario ?? ''} ${row.usuario ?? ''}`
      .toLowerCase()
      .includes(this.textoBusqueda);

  return coincideEtapa && coincideTexto;
};


    this.cargarDatos();
  }

 
  
tieneRol(nombreRol: string): boolean {
    return this.rolesUsuario.some(r => r.trim().toLowerCase() === nombreRol.toLowerCase());
  }


  onTabChange(event: MatTabChangeEvent): void {

    const vistaDestino = this.VISTAS_CONFIG.find(v => v.labelTab === event.tab.textLabel);
    if (vistaDestino) {
      this.vistaActual = vistaDestino.id;
      this.etapaActiva = null;
      this.cargarDatos(); 
    }
   
    
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  // 3. EL METODO ADAPTADO PARA CONSUMIR TU ENDPOINT
  cargarDatos(): void {
    this.loading = true;
    if (this.verHistorial) this.etapaActiva = null;
    

    // Construimos los parámetros de la URL de forma segura
const vistaActual =  this.vistaActual; // 'uso_especifico';
    const emailSesion = this.currentUserEmail ?? ''; 
    const empleadoID = 'RFG';


 if (this.vistaActual === 'pendientes_finalizar') {
   this.requisitionService.getContadoresPorEtapa().subscribe(c => this.contadores = c);
   }
  



    console.log(`Cargando datos para vista: ${vistaActual}, email: ${emailSesion}`);
    // Hacemos la petición GET (Asegúrate de que la ruta coincida con tu backend, ej: apiUrl + '/bandeja')
    this.requisitionService.getBandejaTareas(vistaActual, emailSesion, empleadoID, this.verHistorial ).subscribe({
      next: (data) => {
        this.dataSource.data = data;
        console.log('Datos recibidos:', data);

        // Asignar paginator con un pequeño delay
        setTimeout(() => {
          this.dataSource.paginator = this.paginator;
        });

        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar la bandeja:', err);
        this.snackBar.open('Error al cargar los datos', 'Cerrar', { duration: 3000 });
        this.loading = false;
      }
    });
  }


  CrearSOlicitud(): void {
    this.router.navigate(['/OPL/SolicitudDePedido/crear']);
  }

  // Utilidad para el buscador general
  /*applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
*/


  
  // Expandir / Contraer fila
  toggleDetail(row: requestHeader): void {
    this.selectedRequest = this.selectedRequest === row ? null : row;
  }

applyFilter(event: Event): void {
  this.textoBusqueda = (event.target as HTMLInputElement).value.trim().toLowerCase();
  this.aplicarFiltros();
}

filtrarPorEtapa(key: string): void {
  // Segundo clic en la misma tarjeta = quitar filtro
  this.etapaActiva = this.etapaActiva === key ? null : key;
  this.aplicarFiltros();
}

private aplicarFiltros(): void {
  // Este string solo dispara el filtro; la lógica real está en filterPredicate
  this.dataSource.filter = `${this.etapaActiva}|${this.textoBusqueda}`;
  this.paginator?.firstPage();
}

  /**
   * Lógica para aprobar o detener una solicitud
   */
  confirmarAccion(row: requestHeader, accion: 'aprobar' | 'detener' | 'editar'): void {
    const isAprobar = accion === 'aprobar';

      if (accion === 'editar') {
    this.router.navigate(['/OPL/SolicitudDePedido/editar', row.numero]);
    return;
  }


   // 1. Abrir el Modal Moderno (MatDialog)
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      disableClose: true, // Evita que se cierre al hacer clic afuera
      data: {
        title: isAprobar ? 'Aprobar Solicitud' : 'Detener/Rechazar Solicitud',
        message: isAprobar 
          ? `¿Está seguro que desea APROBAR la solicitud #${row.numero}?`
          : `¿Está seguro que desea DETENER o RECHAZAR la solicitud #${row.numero}?`,
        requiresComment: !isAprobar, // Pide comentario obligatorio si es rechazo
        isDestructive: !isAprobar    // Si es rechazo, el botón será rojo (warn)
      }
    });

   
    // 2. Esperar a que el usuario interactúe con el modal
    dialogRef.afterClosed().subscribe(result => {
      
      // Si result es undefined, significa que presionó "Cancelar"
      if (!result || !result.confirmed) {
        return; 
      }

    //  let nuevoEstado = 0;
      let comentario = result.comentario || '';

  
      const configVista = this.VISTAS_CONFIG.find(v => v.id === this.vistaActual);
      const nuevoEstado = isAprobar ? configVista?.estadoAprobar : configVista?.estadoRechazar;

      if (!nuevoEstado) {
        this.snackBar.open('Acción no permitida para esta vista', 'Cerrar', { duration: 3000 });
        return;

      }

    this.loading = true;
    this.requisitionService.cambiarEstado(row.numero.toString(), this.currentUserEmail || '', nuevoEstado, comentario).subscribe({
      next: () => {
        this.snackBar.open(`Solicitud ${accion === 'aprobar' ? 'aprobada' : 'detenida'} con éxito`, 'Cerrar', { duration: 3000 });
        this.cargarDatos(); // Recargar la tabla para reflejar los cambios
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Error al procesar el cambio de estado', 'Cerrar', { duration: 3000 });
        this.loading = false;
      }
    });
  });
}


puedeEditar(row: requestHeader): boolean {
  return row.estado === 'Emitido';
}

verSolicitud(row: requestHeader): void {
  this.router.navigate(['/OPL/SolicitudDePedido/ver', row.numero]);
}


  // Adaptación de la exportación a Excel
  exportToExcel(): void {
    const dataToExport = this.dataSource.data.map(req => ({
      '# Solicitud': req.numero,
      'Estado': req.estado,
      'Solicitante': req.usuario,
      'Fecha': new Date(req.fecha).toLocaleDateString(),
      'Comentario': req.comentario
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Bandeja');
    XLSX.writeFile(workbook, 'bandeja-tareas.xlsx');
  }


claseEstado(id: number): string {
  if ([10, 11, 12, 13].includes(id)) return 'badge-detenida';
  if (id === 1) return 'badge-aceptada';
  if ([6, 7, 8].includes(id)) return 'badge-revision';
  if (id === 9) return 'badge-autorizada';
  return 'badge-emitida'; // 0 y otros
}


  
}