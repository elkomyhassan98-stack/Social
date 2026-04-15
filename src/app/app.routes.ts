import { Routes } from '@angular/router';
import { AuthlayoutComponent } from './layouts/authlayout/authlayout.component';
import { MainlayoutComponent } from './layouts/mainlayout/mainlayout.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { guestGuard } from './core/guards/guest-guard';
import { authGuard } from './core/guards/auth-guard';
import { FeedComponent } from './features/main/feed/feed.component';
import { ProfileComponent } from './features/main/profile/profile.component';
import { NotificationsComponent } from './features/main/notifications/notifications.component';
import { ChangepasswordComponent } from './features/main/changepassword/changepassword.component';
import { NotfoundComponent } from './shared/components/notfound/notfound.component';
import { SuggesteddetailsComponent } from './features/main/suggesteddetails/suggesteddetails.component';
import { AllpostsComponent } from './shared/components/allposts/allposts.component';
import { ProfiledetailsuserComponent } from './features/main/profiledetailsuser/profiledetailsuser.component';
import { SinglepostComponent } from './features/main/singlepost/singlepost.component';



export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  {
    path: '',
    component: AuthlayoutComponent,
    canActivate: [guestGuard],
    children: [
      { path: 'login', component: LoginComponent, title: 'Login Page | My App' },
      { path: 'register', component: RegisterComponent, title: 'Register Pahge | My App' },
    ],
  },
  {
    path: '',
    component: MainlayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'feed', component: FeedComponent, title: 'Time Line Page | My App' },
      { path: 'profile', component: ProfileComponent, title: 'Prroile Page | My App' },
      { path: 'profiledetails/:id', component: ProfiledetailsuserComponent, title: 'Profile user Page | My App' },
      { path: 'notifications', component: NotificationsComponent, title: 'Notifications Page | My App' },
      { path: 'changepassword', component: ChangepasswordComponent, title: 'Change Password Page | My App' },
      { path: 'suggested', component: SuggesteddetailsComponent, title: 'Suggested Details Page | My App' },
      { path: 'community', component: AllpostsComponent, title: 'All Posts Page | My App' },
      { path: 'single/:id', component: SinglepostComponent, title: 'Single Post Page | My App' },

    ],
  },
  { path: '**', component: NotfoundComponent, title: 'NotFound Page | My App' },
];
