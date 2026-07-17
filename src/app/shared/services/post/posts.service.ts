import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { inject } from '@angular/core/primitives/di';
import { baseUrl } from '../../../../enviroment/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private httpClient:HttpClient=inject(HttpClient);

  getHomeFeedPosts():Observable<any>{
   return this.httpClient.get(`${baseUrl}/posts/feed?only=following&limit=10`)
  }

  getUserPosts(id:string):Observable<any>{
    return this.httpClient.get(`${baseUrl}/users/${id}/posts`)
  }


  likeAndUnlikePost(id:string):Observable<any>{
    return this.httpClient.put(`${baseUrl}/posts/${id}/like`,{})
  }
}
