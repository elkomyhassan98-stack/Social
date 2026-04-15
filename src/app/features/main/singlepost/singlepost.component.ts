import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { CommentpostComponent } from "../../../shared/components/commentpost/commentpost.component";
import { PostsServices } from '../../../core/services/posts/posts.services';
import { Feedpost, feedPosts } from '../../../core/models/posts/feedposts.interface';
import { RealtivetimePipe } from '../../../core/pipe/realtivetime-pipe';

@Component({
  selector: 'app-singlepost',
  imports: [RouterLink, CommentpostComponent, RealtivetimePipe],
  templateUrl: './singlepost.component.html',
  styleUrl: './singlepost.component.css',
})
export class SinglepostComponent implements OnInit {
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  private readonly postsServices: PostsServices = inject(PostsServices)

  signalPost: feedPosts = {} as feedPosts;

  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")

  postId: string = "";

  ngOnInit(): void {
    this.getIdPost()
    this.gitSinglePost()
  }

  getIdPost(): void {
    this.activatedRoute.paramMap.subscribe((param) => {
      this.postId = param.get('id')!
    })
  }

  gitSinglePost(): void {
    this.postsServices.getSinglePost(this.postId).subscribe({
      next: (res) => {
        console.log(res.data.post)
        this.signalPost = res.data.post;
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
