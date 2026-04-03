import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);

  // Ol d with out interceptors
  // header: object = {
  //   headers: {
  //     Authorization: `Bearer ${localStorage.getItem('userSocialToken')}`,
  //   },
  // };
  // getAllPosts(): Observable<any> {
  //   return this.httpClient.get(environment.baseUrl + '/posts', this.header);
  // }
  // createPost(data: object): Observable<any> {
  //   return this.httpClient.post(environment.baseUrl + '/posts', data, this.header);
  // }
  // getSinglePost(postId: string): Observable<any> {
  //   return this.httpClient.get(environment.baseUrl + `/posts/${postId}`, this.header);
  // }
  // deletePost(postId: string): Observable<any> {
  //   return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`, this.header);
  // }

  getAllPosts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + '/posts');
  }
  createPost(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + '/posts', data);
  }
  getSinglePost(postId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${postId}`);
  }
  deletePost(postId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`);
  }
}
