import { Component, Input, input, signal } from '@angular/core';
import { Post } from '../../../core/models/users/userposts.interface';
import { RealtivetimePipe } from '../../../core/pipe/realtivetime-pipe';
import { CommentpostComponent } from "../commentpost/commentpost.component";
import { SharedpostsComponent } from "../sharedposts/sharedposts.component";

@Component({
  selector: 'app-myposts',
  imports: [RealtivetimePipe, CommentpostComponent, SharedpostsComponent],
  templateUrl: './myposts.component.html',
  styleUrl: './myposts.component.css',
})
export class MypostsComponent {
  @Input() iPost!: Post;

  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")

  openImageModale(src: string): void {
    this.modaleImageSrc.set(src)
    this.imageModaleOpen.set(true)
  }

  closeImageModale(): void {
    this.modaleImageSrc.set('')
    this.imageModaleOpen.set(false)
  }
}
