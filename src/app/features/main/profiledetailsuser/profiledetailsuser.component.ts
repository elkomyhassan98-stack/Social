import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { Post } from '../../../core/models/users/userposts.interface';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Oneuser } from '../../../core/models/users/oneuser.interface';
import { MypostsComponent } from "../../../shared/components/myposts/myposts.component";
import { OneComment } from '../../../core/models/commentes/onecomment.interface';
import { CommentsServices } from '../../../core/services/Commentes/comments.services';
import { ProfileComponent } from '../profile/profile.component';
import { feedPosts } from '../../../core/models/posts/feedposts.interface';

@Component({
  selector: 'app-profiledetailsuser',
  imports: [MypostsComponent, RouterLink, ProfileComponent],
  templateUrl: './profiledetailsuser.component.html',
  styleUrl: './profiledetailsuser.component.css',
})
export class ProfiledetailsuserComponent implements OnInit {
  private readonly authServices: AuthServices = inject(AuthServices)
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private readonly commentsServices: CommentsServices = inject(CommentsServices)

  @Input() postId!: string;
  commentsList = signal<OneComment[]>([])
  userProfile = signal<Oneuser | Userprofile | null>(null)
  isMyProfile = signal<boolean>(false)
  userPost = signal<Post[]>([])
  countPosts = signal<number>(0)
  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")

  ngOnInit(): void {
    this.loadProfile()
    this.getCommentPost()
  }

  loadProfile() {
    this.activatedRoute.paramMap.subscribe((param) => {
      const userId = param.get('id')
      if (userId) {
        this.isMyProfile.set(false)
        this.getUserProfile(userId)
        this.getUserPost(userId)
      } else {
        this.isMyProfile.set(true)
        this.getProfileData()
      }
    })
  }

  getUserProfile(userId: string): void {
    this.authServices.getUserProfile(userId).subscribe({
      next: (res) => {
        if (res.success === true) {
          this.userProfile.set(res)
        }
      }
    })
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
          this.userPost.set(res.data.posts)
          this.countPosts.set(res.meta.pagination.total)
        }
      }
    })
  }

  getCommentPost(): void {
    this.commentsServices.getPostComments(this.postId).subscribe({
      next: (res) => {

        if (res.success) {
          this.commentsList.set(res.data.comments)
        }

      },
    })
  }

  followUser(userId: string): void {
    this.authServices.followUnfollowUser(userId).subscribe({
      next: (res) => {
        this.getUserProfile(userId)
      }
    })
  }
}
