import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from '../../authentication/storage.service';
import { environment } from '../../../environments/environment';
import { Notification } from '../../models/Notification'; // sin espacios

@Injectable({ providedIn: 'root' })
export class NotificationService {

  // Eliminamos Socket temporalmente
  // private socket?: Socket;

  private notifications$ = new BehaviorSubject<Notification[]>([]);
  notifications = this.notifications$.asObservable();

  constructor(
    private http: HttpClient,
    private storageService: StorageService
  ) {}

  connect(): void {
    // Sin WebSocket, solo cargamos las notificaciones iniciales
    const user = this.storageService.getEmail();
    if (!user) {
      console.warn('NotificationService: No hay usuario, no se cargan notificaciones');
      return;
    }

    console.log('Cargando notificaciones vía REST para:', user);

    this.http.get<Notification[]>(`${environment.apiUrlqsa}/notifications/${user}`)
      .subscribe({
        next: data => this.notifications$.next(data),
        error: err => console.error('Error al obtener notificaciones', err)
      });

    // Código de Socket comentado para pruebas:
    // this.socket = io(`${environment.wsUrl}/notifications/${user}`, {
    //   transports: ['websocket'],
    //   reconnection: true
    // });
    // this.socket.on('connect', () => ...);
    // this.socket.on('newNotification', ...);
  }

  disconnect(): void {
    // No hay socket que desconectar
    // this.socket?.disconnect();
    // this.socket = undefined;
    this.notifications$.next([]);
  }

  markAsRead(id: number): void {
    this.http.patch(`${environment.apiUrlqsa}/notifications/${id}/mark-read`, {}).subscribe(() => {
      const current = this.notifications$.value.map(n =>
        n.id === id ? { ...n, reading: true } : n
      );
      this.notifications$.next(current);
    });
  }

  delete(id: number): void {
    this.http.delete(`${environment.apiUrlqsa}/notifications/${id}`).subscribe(() => {
      const current = this.notifications$.value.filter(n => n.id !== id);
      this.notifications$.next(current);
    });
  }

  clearAll(): void {
    const user = this.storageService.getEmail();
    if (!user) return;
    this.http.patch(`${environment.apiUrlqsa}/notifications/mark-all-read/${user}`, {}).subscribe(() => {
      this.notifications$.next([]);
    });
  }
}