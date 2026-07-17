import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { Idata, IregisterResponse, IsigninData } from '../../../shared/models/idata';
import { baseUrl } from '../../../../enviroment/enviroment';
import { jwtDecode } from "jwt-decode";
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  httpclient:HttpClient= inject(HttpClient);
  userData:WritableSignal<any>=signal<any>(null);
  router:Router = inject(Router);
  constructor(@Inject(PLATFORM_ID) ID :object) {
    if(isPlatformBrowser(ID)){
    if (localStorage.getItem('userToken')!=null) {
    this.router.navigate(['/home']);
    this.decodedUserData();
  }
    }

  }

  decodedUserData(){
    const token = localStorage.getItem('userToken')!;
    const decoded = jwtDecode(token);
    this.userData.set(decoded);
    console.log(this.userData());

  }

  signup(data:Idata):Observable<IregisterResponse>{
   return this.httpclient.post<IregisterResponse>(`${baseUrl}/users/signup`,data);
  }
  signin(data:IsigninData):Observable<IregisterResponse>{
   return this.httpclient.post<IregisterResponse>(`${baseUrl}/users/signin`,data);
  }



}
