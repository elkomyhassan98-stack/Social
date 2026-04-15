import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, interval, Observable, Subscription } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { NotificationArray } from '../../models/notifications/notifications.interface';
import { Notifications } from './../../models/notifications/notifications.interface';

@Injectable({
  providedIn: 'root',
})
export class NotificationsServices {
  private readonly httpClient = inject(HttpClient)
  private notificationsSubject = new BehaviorSubject<NotificationArray[]>([])
  notification$ = this.notificationsSubject.asObservable();
  private unReadCountSubject = new BehaviorSubject<number>(0)
  unReadCount$ = this.unReadCountSubject.asObservable();

  private allNotification: NotificationArray[] = []
  private pollingSub!: Subscription;
  private limit: number = 50;

  getAllNotifications() {
    return this.httpClient.get<Notifications>(environment.baseUrl + `/notifications?page=1&limit=${this.limit}`).subscribe((res) => {
      const newNotification = res.data.notifications;
      this.mergeNotifications(newNotification)
      this.ubdateState()
    })
  }

  private mergeNotifications(newData: NotificationArray[]) {
    const map = new Map<string, NotificationArray>()
    this.allNotification.forEach((n) => map.set(n._id, n));
    newData.forEach((n) => map.set(n._id, n));
    this.allNotification = Array.from(map.values())
  };


  markAsRead(notificationId: string) {
    this.httpClient.patch(environment.baseUrl + `/notifications/${notificationId}/read`, {}).subscribe(() => {
      this.allNotification = this.allNotification.map((n) =>
        n._id === notificationId ? { ...n, isRed: true } : n,)
      this.ubdateState()
    })
  }
  startPolling() {
    if (this.pollingSub) return;
    this.pollingSub = interval(60000).subscribe(() => {
      this.getAllNotifications()
    })
  }
  stopPolling() {
    this.pollingSub.unsubscribe()
  }

  private ubdateState() {
    this.notificationsSubject.next([...this.allNotification])
    const unread = this.allNotification.filter((n) => !n.isRead).length
    this.unReadCountSubject.next(unread)
  }
}
