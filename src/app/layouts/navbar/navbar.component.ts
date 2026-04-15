import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AuthServices } from '../../core/services/auth/auth.services';
import { LoginUser } from '../../core/models/login/login.interface';
import { NotificationsServices } from '../../core/services/notifications/notifications.services';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  private readonly authServices: AuthServices = inject(AuthServices);
  private readonly notificationsServices: NotificationsServices = inject(NotificationsServices);

  userDataMenue!: LoginUser;
  isDropDownOpen: boolean = false;
  private unReadCountSub!: Subscription
  unReadCount = signal(0);
  toggleDropDown(): void {
    this.isDropDownOpen = !this.isDropDownOpen
  }
  closeDropDown(): void {
    this.isDropDownOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickInside = target.closest('.profile-container')

    if (!clickInside) {
      this.closeDropDown();
    }
  }

  ngOnInit(): void {
    this.userDataMenue = this.getUserDataWhenLogin()
    this.unReadCountSub = this.notificationsServices.unReadCount$.subscribe((count) => {
      this.unReadCount.set(count);
    })
    this.notificationsServices.getAllNotifications()
    this.notificationsServices.startPolling()
  }

  getUserDataWhenLogin(): LoginUser {
    const userData = this.authServices.getUserData();
    console.log(userData)
    return userData
  }

  logOut(): void {
    return this.authServices.signOut()
  }
}
