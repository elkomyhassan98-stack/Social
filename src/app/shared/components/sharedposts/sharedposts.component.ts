import { Component, Input, signal } from '@angular/core';
import { feedPosts } from '../../../core/models/posts/feedposts.interface';

@Component({
  selector: 'app-sharedposts',
  imports: [],
  templateUrl: './sharedposts.component.html',
  styleUrl: './sharedposts.component.css',
})
export class SharedpostsComponent {
  @Input() sharedItem!: feedPosts;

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
