import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { baseUrl } from '../../../../enviroment/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  httpclient:HttpClient=inject(HttpClient);




  getMyProfile():Observable<any>{
    return this.httpclient.get(`${baseUrl}/users/profile-data`);
  }


  getUsrProfile(id:string):Observable<any>{
    return this.httpclient.get(`${baseUrl}/users/${id}/profile`);
  }

}
