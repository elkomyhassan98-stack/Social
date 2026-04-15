import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommentsServices } from '../../../core/services/Commentes/comments.services';
import { OneComment } from '../../../core/models/commentes/onecomment.interface';
import { FormControl, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { RealtivetimePipe } from '../../../core/pipe/realtivetime-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-commentpost',
  imports: [ReactiveFormsModule, RealtivetimePipe, RouterLink],
  templateUrl: './commentpost.component.html',
  styleUrl: './commentpost.component.css',
})
export class CommentpostComponent implements OnInit {
  private readonly commentsServices: CommentsServices = inject(CommentsServices)
  private readonly toastrService = inject(ToastrService);
  @Input() postId!: string;
  commentsList = signal<OneComment[]>([])
  userPhoto: string = "";
  nameUser: string = "";


  imageModaleOpen = signal<boolean>(false)
  modaleImageSrc = signal<string>("")


  savePhoto!: File;
  imageUrl: string | ArrayBuffer | null | undefined;
  content: FormControl = new FormControl("", [Validators.required])

  commentControl: FormControl = new FormControl

  ngOnInit(): void {
    this.userPhoto = JSON.parse(localStorage.getItem('userInfo')!)?.photo
    this.nameUser = JSON.parse(localStorage.getItem('userInfo')!)?.name
    this.getCommentPost()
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

  changeCommentImg(e: Event): void {
    e.preventDefault();

    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.savePhoto = input.files[0];

      const fileReder = new FileReader;
      fileReder.readAsDataURL(this.savePhoto)
      fileReder.onload = (e: ProgressEvent<FileReader>) => {
        this.imageUrl = e.target?.result;
      }
    }
  }

  submitFormData(e: SubmitEvent): void {
    e.preventDefault()
    const formData: FormData = new FormData();
    if (this.commentControl.value) {
      formData.append('content', this.commentControl.value)
    }
    if (this.savePhoto) {
      formData.append('image', this.savePhoto)
    }


    this.commentsServices.creatComment(this.postId, formData).subscribe({
      next: (res) => {
        console.log(res)
        if (res.seccess) {
          this.commentControl.reset()
          this.getCommentPost();
          this.toastrService.success(res.message, 'socialApp', { closeButton: true, timeOut: 1500, progressBar: true })
          // show pefore refresh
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
}
