import { CommonModule, NgClass } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { Component, HostListener } from '@angular/core';
import { ToggleService } from '../sidebar/toggle.service';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { CustomizerSettingsService } from '../../customizer-settings/customizer-settings.service';
import { Observable } from 'rxjs/internal/Observable';
import { NotificationService } from '../../qsamax/notification/notification.service';
import { map } from 'rxjs/internal/operators/map';
import { Notification } from '../../models/Notification';


@Component({
    selector: 'app-header',
    imports: [
        NgClass, MatMenuModule, MatButtonModule, RouterLink,
        CommonModule

    ],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {

    // isSidebarToggled
    isSidebarToggled = false;

    // isToggled
    isToggled = false;
    notifications$!: Observable<Notification[]>;
      unreadCount$!: Observable<number>;

    constructor(
        private toggleService: ToggleService,
        public themeService: CustomizerSettingsService,
        private router: Router,
        private notificationService: NotificationService,
        
    ) {
        this.toggleService.isSidebarToggled$.subscribe(isSidebarToggled => {
            this.isSidebarToggled = isSidebarToggled;
        });
        this.themeService.isToggled$.subscribe(isToggled => {
            this.isToggled = isToggled;
        });
    }


     ngOnInit(): void {
    this.notificationService.connect();
    this.notifications$ = this.notificationService.notifications;
    this.unreadCount$ = this.notifications$.pipe(
      map(list => list.filter(n => !n.reading).length)
    );
  }


    ngOnDestroy(): void {
    this.notificationService.disconnect();
  }

  openNotification(notif: Notification): void {
    if (!notif.reading) {
      this.notificationService.markAsRead(notif.id);
    }
    this.notificationService.delete(notif.id); // se elimina al abrirla, como acordamos
    if (notif.pathDestine) {
      this.router.navigate([notif.pathDestine], {
        queryParams: { entityId: notif.entityId }
      });
    }
  }

  clearAll(): void {
    this.notificationService.clearAll();
  }

  timeAgo(date: string): string {
    const diffMs = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diffMs / 60000);
    if (minutes < 1) return 'ahora';
    if (minutes < 60) return `hace ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `hace ${hours} hr${hours > 1 ? 's' : ''}`;
    const days = Math.floor(hours / 24);
    return `hace ${days} día${days > 1 ? 's' : ''}`;
  }

  iconFor(module: string): string {
    const icons: Record<string, string> = {
      solicitud: 'assignment_turned_in',
      orden_compra: 'shopping_cart',
      pago: 'payments',
      recibo: 'receipt_long'
    };
    return icons[module] ?? 'notifications';
  }


    // Burger Menu Toggle
    toggle() {
        this.toggleService.toggle();
    }

    // Header Sticky
    isSticky: boolean = false;
    @HostListener('window:scroll', ['$event'])
    checkScroll() {
        const scrollPosition = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
        if (scrollPosition >= 50) {
            this.isSticky = true;
        } else {
            this.isSticky = false;
        }
    }

    // Dark Mode
    toggleTheme() {
        this.themeService.toggleTheme();
    }

}