import { Component, inject, OnInit, signal } from '@angular/core';
import { NotificationsServices } from '../../../core/services/notifications/notifications.services';
import { Router, RouterLink } from '@angular/router';
import { NotificationArray } from '../../../core/models/notifications/notifications.interface';
import { RealtivetimePipe } from '../../../core/pipe/realtivetime-pipe';

@Component({
  selector: 'app-notifications',
  imports: [RealtivetimePipe, RouterLink],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css',
})
export class NotificationsComponent implements OnInit {
  private notificationsServices: NotificationsServices = inject(NotificationsServices)
  private router: Router = inject(Router)

  notifications = signal<NotificationArray[]>([])
  filteredNotifications = signal<NotificationArray[]>([])

  unReadCount = signal<number>(0)
  readCount = signal<number>(0)
  currentFilter: 'all' | 'unread' | 'read' = 'all';

  ngOnInit(): void {
    this.notificationsServices.notification$.subscribe((notifys) => {
      this.notifications.set(notifys)
      this.applyFilter()
      this.uPdateCounts()
    })

    this.notificationsServices.unReadCount$.subscribe((count) => {
      this.unReadCount.set(count)
    })
  }
  applyFilter() {
    switch (this.currentFilter) {
      case 'all': this.filteredNotifications.set([...this.notifications()])
        break;
      case 'unread': this.filteredNotifications.set(this.notifications().filter((n) => !n.isRead))
        break;
      case 'read': this.filteredNotifications.set(this.notifications().filter((n) => n.isRead))
        break;
    }
  }
  showeAllNotifications() {
    this.currentFilter = 'all';
    this.applyFilter()
  }
  showeUnReadNotifications() {
    this.currentFilter = 'unread';
    this.applyFilter()
  }
  showeReadNotifications() {
    this.currentFilter = 'read';
    this.applyFilter()
  }

  markAsRea(id: string) {
    this.notificationsServices.markAsRead(id)
  }

  uPdateCounts() {
    this.unReadCount.set((this.notifications().filter((n) => !n.isRead)).length)
    this.readCount.set((this.notifications().filter((n) => n.isRead)).length)
  }
}
