import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { RegisterApiData, RegisterResponse } from '../../models/register/register.interface';
import { LoginApiData, LoginResponse, LoginUser } from '../../models/login/login.interface';
import { ChangepassPody, changePassResponse } from '../../models/changePass/changepass.interface';
import { Suggesteduser } from '../../models/suugest/suggesteduser.interface';
import { Oneuser } from '../../models/users/oneuser.interface';
import { Userposts } from './../../models/users/userposts.interface';
import { feedPosts } from '../../models/posts/feedposts.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);



  sigUp(data: RegisterApiData): Observable<RegisterResponse> {
    return this.httpClient.post<RegisterResponse>(environment.baseUrl + '/users/signup', data)
  }

  sigIn(data: LoginApiData): Observable<LoginResponse> {
    return this.httpClient.post<LoginResponse>(environment.baseUrl + '/users/signin', data)
  }

  changePass(changePass: ChangepassPody): Observable<changePassResponse> {
    return this.httpClient.patch<changePassResponse>(environment.baseUrl + '/users/change-password', changePass)
  }

  getUserData(): LoginUser {
    const data = localStorage.getItem('userInfo')!;
    return JSON.parse(data) as LoginUser;
  }

  signOut(): void {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userInfo');

    this.router.navigate(['/login'])
  }

  // uploadProfilePhoto(): Observable<any> {
  //   return this.httpClient.put(environment.baseUrl + `/users/upload-photo`, )
  // }

  getMyProfile(): Observable<Oneuser> {
    return this.httpClient.get<Oneuser>(environment.baseUrl + `/users/profile-data`)
  }

  getBookMarks(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/users/bookmarks`)
  }

  getFollowSuggestions(page: number, limit: number): Observable<Suggesteduser> {
    return this.httpClient.get<Suggesteduser>(environment.baseUrl + `/users/suggestions?page=${page}&limit=${limit}`)
  }

  getUserProfile(userId: string): Observable<any> {
    return this.httpClient.get<any>(environment.baseUrl + `/users/${userId}/profile`)
  }

  followUnfollowUser(userId: string): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/users/${userId}/follow`, null)
  }

  getUserPosts(userId: string): Observable<Userposts> {
    return this.httpClient.get<Userposts>(environment.baseUrl + `/users/${userId}/posts`)
  }
}
