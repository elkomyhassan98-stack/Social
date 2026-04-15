import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CommentsServices {
  private readonly httpClient = inject(HttpClient)



  getPostComments(postId: string): Observable<any> {
    return this.httpClient.get<any>(environment.baseUrl + `/posts/${postId}/comments`)
  }

  creatComment(postId: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts/${postId}/comments`, data)
  }

  updateComment(postId: string, commentId: string, data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/comments/${commentId}`, data)
  }

  deleteComment(postId: string, commentId: string, data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/comments/${commentId}`, data)
  }

  likeUnlikeComment(postId: string, commentId: string, data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/comments/${commentId}/like`, data)
  }
}
