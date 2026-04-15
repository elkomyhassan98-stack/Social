import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Feedpost, feedPosts } from '../../../core/models/posts/feedposts.interface';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { PostsServices } from '../../../core/services/posts/posts.services';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommentpostComponent } from "../commentpost/commentpost.component";
import { ToastrService } from 'ngx-toastr';
import { SharedpostsComponent } from "../sharedposts/sharedposts.component";
import { RealtivetimePipe } from '../../../core/pipe/realtivetime-pipe';
import { RouterLink } from "@angular/router";
import { Likeorunlike } from '../../../core/models/posts/likeorunlike/likeorunlike.interface';
import { initFlowbite } from 'flowbite';
@Component({
  selector: 'app-allposts',
  imports: [ReactiveFormsModule, CommentpostComponent, SharedpostsComponent, RealtivetimePipe, RouterLink],
  templateUrl: './allposts.component.html',
  styleUrl: './allposts.component.css',
})
export class AllpostsComponent implements OnInit {
  @Input() feedPost!: feedPosts;


  userId: string = "";
  userPhoto: string = "";
  nameUser: string = "";

  ngOnInit(): void {
    this.userId = JSON.parse(localStorage.getItem('userInfo')!)?._id
    this.userPhoto = JSON.parse(localStorage.getItem('userInfo')!)?.photo
    this.nameUser = JSON.parse(localStorage.getItem('userInfo')!)?.name
    initFlowbite();
  }
  private readonly postsServices: PostsServices = inject(PostsServices)
  private readonly authServices: AuthServices = inject(AuthServices)
  private readonly toastrService = inject(ToastrService);

  idUser = JSON.parse(localStorage.getItem('userInfo')!)._id

  feedPosts = signal<feedPosts[]>([])
  likePost = signal<Likeorunlike[]>([])

  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")

  limit: number = 20;

  getHomeFeedPost(type: string): void {
    this.postsServices.getHomeFeed(type, this.limit).subscribe({
      next: (res) => {
        if (res.success === true) {
          this.feedPosts.set(res.data.posts)
        }
      },
    })
  }

  deletePostItem(postId: string): void {
    this.postsServices.deletePost(postId).subscribe({
      next: (res) => {
        console.log(res)
        if (res.success) {
          this.toastrService.success(res.message, 'socialApp', { closeButton: true, timeOut: 1500, progressBar: true })
          this.getHomeFeedPost('all')
        }
      },
    })
  }

  likeOrUnlikePost(postId: string) {
    this.postsServices.likeUnlikePost(postId).subscribe({
      next: (res) => {
        if (res.success) {
          this.getHomeFeedPost("all")
        }

      }
    })
  }

  savePost(postId: string) {
    this.postsServices.markUnbookmarkPost(postId).subscribe({
      next: (res) => {
        if (res.success) {
          this.getHomeFeedPost("all")
        }
      }
    })
  }

  sharePost(postId: string) {
    this.postsServices.sharePost(postId).subscribe({
      next: (res) => {
        if (res.success) {
          this.getHomeFeedPost("all")
        }
      }
    })
  }

  // ubdatePostItem(postId: string): void {
  //   this.postsServices.updatePost(postId).subscribe({
  //     next: (res) => {
  //       console.log(res)
  //       if (res.success) {
  //         this.toastrService.success(res.message, 'socialApp', { closeButton: true, timeOut: 1500, progressBar: true })
  //         this.getHomeFeedPost('all')
  //       }
  //     },
  //   })
  // }

  openImageModale(src: string): void {
    this.modaleImageSrc.set(src)
    this.imageModaleOpen.set(true)
  }

  closeImageModale(): void {
    this.modaleImageSrc.set('')
    this.imageModaleOpen.set(false)
  }
}
