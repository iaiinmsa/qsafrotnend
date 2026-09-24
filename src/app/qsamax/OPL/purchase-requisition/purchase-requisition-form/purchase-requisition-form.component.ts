// purchase-requisition-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { MaterialModule } from '../../../shared/material.module';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { PurchaseRequisitionService } from '../purchase-requisition.service';

type ModoFormulario = 'crear' | 'editar' | 'ver';

@Component({
  selector: 'app-purchase-requisition-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, MatProgressSpinnerModule],
  templateUrl: './purchase-requisition-form.component.html',
  styleUrls: ['./purchase-requisition-form.component.scss']
})
export class PurchaseRequisitionFormComponent implements OnInit {
  solicitudForm!: FormGroup;
  guardando = false;
  guardadoExitoso = false;
  cargando = false;

  modo: ModoFormulario = 'crear';
  numeroSolicitud: number | null = null;

  // ✅ Info adicional solo relevante en modo "ver"
  estadoActual = '';
  comentarioRevision: string | null = null;
  comentarioAutorizacion: string | null = null;
  comentarioAprobacion: string | null = null;
      requestedBy: string | null = null;
  reviewedBy: string | null = null;
  authorizedBy: string | null = null;
  requestComment: string | null = null;
 



    get modoEdicion(): boolean {
    return this.modo === 'editar';
  }

  get soloLectura(): boolean {
    return this.modo === 'ver';
  }

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private requisitionService: PurchaseRequisitionService
  ) {}

  ngOnInit(): void {
    this.solicitudForm = this.fb.group({
      comentario: ['', Validators.required],
      usoEspecifico: ['', Validators.required],
      detalles: this.fb.array([])
    });

    const numeroParam = this.route.snapshot.paramMap.get('numero');
    const esVer = this.route.snapshot.url.some(seg => seg.path === 'ver');

    if (numeroParam) {
      this.modo = esVer ? 'ver' : 'editar';
      this.numeroSolicitud = Number(numeroParam);
      this.cargarSolicitudExistente(this.numeroSolicitud);
    } else {
      this.modo = 'crear';
      this.agregarFila();
    }
  }



  private cargarSolicitudExistente(numero: number): void {
    this.cargando = true;

    this.requisitionService.obtenerPorNumero(numero).subscribe({
      next: (response: any) => {
        console.log('Datos obtenidos de la API:', response);
        const data = Array.isArray(response) ? response[0] : response;

         if (!data) {
        this.snackBar.open('Solicitud no encontrada', 'Cerrar', { duration: 3000 });
        this.router.navigate(['/OPL/SolicitudDePedido']);
        return;
      }

         // ✅ Log para depuración
        this.solicitudForm.patchValue({
          comentario: data.comentario,
          usoEspecifico: data.usoEspecifico
        });

        this.detalles.clear();
      if (data.detalles && Array.isArray(data.detalles)) {
        data.detalles.forEach((articulo: any) => {
          this.detalles.push(this.fb.group({
            articulo: [articulo.articulo, Validators.required],
            descripcion: [articulo.descripcion, Validators.required],
            cantidad: [articulo.cantidad, [Validators.required, Validators.min(1)]],
            unidad: [articulo.unidad, Validators.required],
            etiquetas: [articulo.etiquetas || '']
          }));
        });
      } else {
        // Si no hay detalles, agregar al menos una fila vacía
        this.agregarFila();
      }

        // ✅ Guarda la info extra para mostrarla en modo "ver"
   // ✅ Deja SOLO esto, sin las líneas duplicadas en minúscula
this.estadoActual = data.estado ?? data.status;
this.requestedBy = data.RequestedBy ?? null;
this.reviewedBy = data.ReviewedBy ?? null;
this.authorizedBy = data.AuthorizedBy ?? null;
this.requestComment = data.RequestComment ?? null;
this.comentarioRevision = data.ReviewComment ?? null;
this.comentarioAutorizacion = data.AuthComment ?? null;
this.comentarioAprobacion = data.ApprovalComment ?? null;

 console.log('Comentarios obtenidos:', {
          requestComment: this.requestComment,
          comentarioRevision: this.comentarioRevision,
          comentarioAutorizacion: this.comentarioAutorizacion,
          comentarioAprobacion: this.comentarioAprobacion
        });
       
        // ✅ Si es solo lectura, deshabilita TODO el formulario de una vez
        if (this.soloLectura) {
          this.solicitudForm.disable();
        }

        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
        this.snackBar.open('No se pudo cargar la solicitud', 'Cerrar', { duration: 3000 });
        this.router.navigate(['/OPL/SolicitudDePedido']);
      }
    });
  }

  get detalles(): FormArray {
    return this.solicitudForm.get('detalles') as FormArray;
  }

  agregarFila(): void {
    const fila = this.fb.group({
      articulo: ['', Validators.required],
      descripcion: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      unidad: ['UN', Validators.required],
      etiquetas: ['']
    });
    this.detalles.push(fila);
  }

  eliminarFila(index: number): void {
    if (this.detalles.length > 1) {
      this.detalles.removeAt(index);
    } else {
      this.snackBar.open('Debe haber al menos un artículo en la solicitud.', 'Cerrar', { duration: 3000 });
    }
  }

  guardarSolicitud(): void {
    if (this.soloLectura) return; // ✅ nunca debería llamarse, pero por seguridad extra

    if (this.solicitudForm.invalid) {
      this.solicitudForm.markAllAsTouched();
      this.snackBar.open('Por favor, complete todos los campos requeridos.', 'Cerrar', { duration: 3000 });
      return;
    }

    this.guardando = true;
    const datosGuardar = this.solicitudForm.value;

    const peticion$ = this.modo === 'editar' && this.numeroSolicitud
      ? this.requisitionService.actualizar(this.numeroSolicitud, datosGuardar)
      : this.requisitionService.crear(datosGuardar);

    peticion$.subscribe({
      next: () => {
        this.guardadoExitoso = true;
        this.guardando = false;
        const mensaje = this.modo === 'editar' ? 'Solicitud actualizada exitosamente' : 'Solicitud creada exitosamente';
        this.snackBar.open(mensaje, 'Cerrar', { duration: 3000 });
        this.router.navigate(['/OPL/SolicitudDePedido']);
      },
      error: () => {
        this.guardando = false;
        this.snackBar.open('Error al guardar la solicitud', 'Cerrar', { duration: 3000 });
      }
    });
  }

  cancelar(): void {
    if (this.soloLectura || !this.solicitudForm.dirty) {
      this.router.navigate(['/OPL/SolicitudDePedido']);
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      disableClose: true,
      data: {
        title: 'Cancelar Solicitud',
        message: '¿Seguro que deseas cancelar? Perderás los cambios que no has guardado.',
        requiresComment: false,
        isDestructive: true
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.confirmed) {
        this.router.navigate(['/OPL/SolicitudDePedido']);
      }
    });
  }


  get tituloPagina(): string {
  switch (this.modo) {
    case 'crear': return 'Nueva Solicitud de Suministros';
    case 'editar': return 'Editar Solicitud de Suministros';
    case 'ver': return 'Ver Solicitud de Suministros';
  }
}



get textoBreadcrumb(): string {
  if (this.modo === 'crear') return 'Nueva';
  return (this.modo === 'editar' ? 'Editar #' : 'Ver #') + this.numeroSolicitud;
}


}