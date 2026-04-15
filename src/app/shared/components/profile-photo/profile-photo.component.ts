import { Component, inject, signal } from '@angular/core';
import { Post } from '../../../core/models/users/userposts.interface';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { Oneuser } from '../../../core/models/users/oneuser.interface';

@Component({
  selector: 'app-profile-photo',
  imports: [],
  templateUrl: './profile-photo.component.html',
  styleUrl: './profile-photo.component.css',
})
export class ProfilePhotoComponent {
  private readonly authServices: AuthServices = inject(AuthServices);

  userProfile = signal<Oneuser | null>(null)
  userPost = signal<Post[]>([])
  countPosts = signal<number>(0)

  getUserPost(userId: string): void {
    this.authServices.getUserPosts(userId).subscribe({
      next: (res) => {
        if (res.success) {
          console.log(res.data)
          this.userPost.set(res.data.posts)
          this.countPosts.set(res.meta.pagination.total)
        }
      }
    })
  }

}
