import { Component, inject, OnInit, signal } from '@angular/core';
import { LeftsideComponent } from "../../../layouts/leftside/leftside.component";
import { AllpostsComponent } from "../../../shared/components/allposts/allposts.component";
import { PostsServices } from '../../../core/services/posts/posts.services';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { feedPosts } from '../../../core/models/posts/feedposts.interface';
import { CreatpostComponent } from "../../../shared/components/creatpost/creatpost.component";
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-feed',
  imports: [LeftsideComponent, AllpostsComponent, CreatpostComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent implements OnInit {
  private readonly postsServices: PostsServices = inject(PostsServices)
  private readonly authServices: AuthServices = inject(AuthServices)
  private readonly toastrService = inject(ToastrService);


  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")

  feedPost = signal<feedPosts[]>([])
  selectedFilter: 'all' | 'following' | 'me' = 'all';
  limit: number = 20;
  currentUserId: string = "";
  userId: string = "";

  ngOnInit(): void {
    this.getHomeFeedPost('all')
  }

  getHomeFeedPost(type: string): void {
    this.postsServices.getHomeFeed(type, this.limit).subscribe({
      next: (res) => {
        if (res.success === true) {

          this.feedPost.set(res.data.posts)

        }
      },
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

  onFilterClick(filter: 'all' | 'following' | 'me') {
    this.selectedFilter = filter;
    this.getHomeFeedPost(filter)
  }
  isActive(filter: 'all' | 'following' | 'me') {
    return this.selectedFilter === filter;
  }
}
