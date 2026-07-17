import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { baseUrl } from '../../../enviroment/enviroment';
import { Observable } from 'rxjs';
import { Ifriends } from '../models/ifriends';

@Injectable({
  providedIn: 'root',
})
export class FriendsService {
  httpclient:HttpClient=inject(HttpClient);


  getSuggestedFriends():Observable<Ifriends>{
    return this.httpclient.get<Ifriends>(`${baseUrl}/users/suggestions?limit=10`);
  }
}
