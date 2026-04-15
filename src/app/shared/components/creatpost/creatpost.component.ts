import { Component, inject, OnInit, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { PostsServices } from '../../../core/services/posts/posts.services';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { feedPosts } from '../../../core/models/posts/feedposts.interface';

@Component({
  selector: 'app-creatpost',
  imports: [ReactiveFormsModule],
  templateUrl: './creatpost.component.html',
  styleUrl: './creatpost.component.css',
})
export class CreatpostComponent implements OnInit {
  private readonly postsServices: PostsServices = inject(PostsServices)
  private readonly authServices: AuthServices = inject(AuthServices)
  private readonly toastrService = inject(ToastrService);

  feedPost = signal<feedPosts[]>([])
  limit: number = 20;
  saveFile!: File;
  imgUrl: string | ArrayBuffer | null | undefined;
  content: FormControl = new FormControl("", [Validators.required])
  privacy: FormControl = new FormControl("public")
  userId: string = "";
  userPhoto: string = "";
  nameUser: string = "";

  ngOnInit(): void {
    this.userId = JSON.parse(localStorage.getItem('userInfo')!)?._id
    this.userPhoto = JSON.parse(localStorage.getItem('userInfo')!)?.photo
    this.nameUser = JSON.parse(localStorage.getItem('userInfo')!)?.name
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

  changeImage(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.saveFile = input.files[0];

      const fileReder = new FileReader;
      fileReder.readAsDataURL(this.saveFile)
      fileReder.onload = (e: ProgressEvent<FileReader>) => {
        this.imgUrl = e.target?.result;
      }
    }
  }

  submitForm(e: Event, form: HTMLFormElement): void {
    e.preventDefault()
    // appende form data ===> send BE
    const formData = new FormData()
    if (this.content.value) {
      formData.append('body', this.content.value)
    }
    if (this.privacy.value) {
      formData.append('privacy', this.privacy.value)
    }
    if (this.privacy.value) {
      formData.append('image', this.saveFile)
    }

    // call api craet post
    this.postsServices.creatPosts(formData).subscribe({
      next: (res) => {
        console.log(res)
        if (res.success) {
          form.reset()
          this.imgUrl = "";
          this.getHomeFeedPost('all')
          this.toastrService.success(res.message, 'socialApp', { closeButton: true, timeOut: 1500, progressBar: true })
        }
      },
    })
  }
}
