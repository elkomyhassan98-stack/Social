import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Feedpost, feedPosts } from '../../models/posts/feedposts.interface';


@Injectable({
  providedIn: 'root',
})
export class PostsServices {
  private readonly httpClient = inject(HttpClient);


  getAllPosts(): Observable<any> {
    return this.httpClient.get<any>(environment.baseUrl + `posts`)
  }

  getHomeFeed(type: string, limit: number): Observable<Feedpost> {
    return this.httpClient.get<Feedpost>(environment.baseUrl + `/posts/feed?only=${type}&${limit}`)
  }

  creatPosts(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts`, data)
  }

  getSinglePost(postId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${postId}`)
  }

  getPostLike(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/:postId/likes`)
  }

  updatePost(postId: string, data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}`, data)
  }

  deletePost(postId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`)
  }

  likeUnlikePost(postId: string): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/like`, null)
  }

  markUnbookmarkPost(postId: string): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/bookmark`, null)
  }

  sharePost(postId: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts/${postId}/share`, null)
  }
}
