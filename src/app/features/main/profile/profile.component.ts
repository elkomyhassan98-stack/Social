import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { Oneuser } from '../../../core/models/users/oneuser.interface';
import { Post } from '../../../core/models/users/userposts.interface';
import { MypostsComponent } from "../../../shared/components/myposts/myposts.component";
import { ActivatedRoute } from '@angular/router';
import { ProfilePhotoComponent } from "../../../shared/components/profile-photo/profile-photo.component";
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-profile',
  imports: [MypostsComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  private readonly authServices: AuthServices = inject(AuthServices);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  userProfile = signal<Oneuser | null>(null)
  isMyProfile = signal<boolean>(false)
  userPost = signal<Post[]>([])
  countPosts = signal<number>(0)
  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")

  ngOnInit(): void {
    this.getProfileData()
    initFlowbite();
  }


  getProfileData(): void {
    this.authServices.getMyProfile().subscribe({
      next: (res) => {
        if (res.success === true) {
          console.log(res.data)

          this.userProfile.set(res)
          const userId = res.data.user._id;
          this.getUserPost(userId)

        }
      }
    })
  }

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



  openImageModale(src: string): void {
    this.modaleImageSrc.set(src)
    this.imageModaleOpen.set(true)
  }

  closeImageModale(): void {
    this.modaleImageSrc.set('')
    this.imageModaleOpen.set(false)
  }
}
