import { Injectable, OnDestroy, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { fromEvent, merge, Subject, timer } from 'rxjs';
import { switchMap, takeUntil, startWith } from 'rxjs/operators';
import { StorageService } from './storage.service';
import { ConfirmDialogComponent } from '../qsamax/OPL/purchase-requisition/dialogs/confirm-dialog.component';


@Injectable({ providedIn: 'root' })
export class IdleTimeoutService implements OnDestroy {

  // Tiempo total sin actividad antes del cierre forzoso: 7 minutos
  private readonly TIEMPO_INACTIVIDAD_MS = 240 * 60 * 1000;
  // Tiempo de aviso previo al cierre: 2 minutos
  private readonly TIEMPO_AVISO_MS = 2 * 60 * 1000;

  private destroy$ = new Subject<void>();
  private activo = false;
  private dialogoAvisoRef: any = null;
  private timeoutCierreForzoso: any = null;

  constructor(
    private ngZone: NgZone,
    private router: Router,
    private storageService: StorageService,
    private dialog: MatDialog          // ← inyectamos MatDialog
  ) {}

  iniciar(): void {
    if (this.activo) return;
    this.activo = true;

    const eventos$ = merge(
      fromEvent(document, 'mousemove'),
      fromEvent(document, 'mousedown'),
      fromEvent(document, 'keydown'),
      fromEvent(document, 'scroll'),
      fromEvent(document, 'touchstart'),
      fromEvent(window, 'wheel')
    );

    this.ngZone.runOutsideAngular(() => {
      eventos$
        .pipe(
          startWith(null),  // dispara el primer temporizador apenas se inicia
          switchMap(() => {
            // Si ya hay un diálogo abierto, lo cerramos porque hubo actividad
            this.cerrarDialogoAviso();
            // Programa la aparición del aviso después de (inactividad total - tiempo de aviso) ms
            return timer(this.TIEMPO_INACTIVIDAD_MS - this.TIEMPO_AVISO_MS);
          }),
          takeUntil(this.destroy$)
        )
        .subscribe(() => {
          // Al cumplirse el plazo, mostramos el aviso desde la zona Angular
          this.ngZone.run(() => this.mostrarAvisoPrevio());
        });
    });
  }

  detener(): void {
    this.activo = false;
    this.destroy$.next();
    this.cerrarDialogoAviso(); // limpia cualquier diálogo pendiente
  }

  // Abre el modal de aviso y programa el cierre forzoso
  private mostrarAvisoPrevio(): void {
    this.dialogoAvisoRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      disableClose: true,
      data: {
        title: 'Sesión por expirar',
        message: 'Tu sesión se cerrará en 2 minutos por inactividad. ¿Deseas continuar conectado?',
        requiresComment: false,
        isDestructive: false
      }
    });

    // Si el usuario no responde en TIEMPO_AVISO_MS, cerramos sesión
    this.timeoutCierreForzoso = setTimeout(() => {
      this.dialogoAvisoRef?.close();
      this.cerrarSesionPorInactividad();
    }, this.TIEMPO_AVISO_MS);

    // Cuando el usuario cierra el diálogo (clic en "Seguir conectado")
    this.dialogoAvisoRef.afterClosed().subscribe((result: any) => {
      // Limpiamos el timeout de cierre forzoso
      if (this.timeoutCierreForzoso) {
        clearTimeout(this.timeoutCierreForzoso);
        this.timeoutCierreForzoso = null;
      }
      this.dialogoAvisoRef = null;

      // Si el usuario confirmó, no hacemos nada extra:
      // el switchMap ya se reinició por el propio clic (actividad).
      // Si no confirmó (caso raro porque disableClose=true), podrías forzar cierre:
      if (!result?.confirmed) {
        this.cerrarSesionPorInactividad();
      }
    });
  }

  // Cierra el diálogo de aviso si está abierto y limpia el timeout
  private cerrarDialogoAviso(): void {
    if (this.dialogoAvisoRef) {
      this.dialogoAvisoRef.close({ confirmed: true });
      this.dialogoAvisoRef = null;
    }
    if (this.timeoutCierreForzoso) {
      clearTimeout(this.timeoutCierreForzoso);
      this.timeoutCierreForzoso = null;
    }
  }

  private cerrarSesionPorInactividad(): void {
    this.storageService.clearUserSession();
    this.router.navigate(['/authentication'], {
     // queryParams: { motivo: 'inactividad' }
    });
  }

  ngOnDestroy(): void {
    this.detener();
    this.destroy$.complete();
  }
}