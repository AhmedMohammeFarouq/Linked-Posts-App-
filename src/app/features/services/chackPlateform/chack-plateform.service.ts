import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import e from 'express';

@Injectable({
  providedIn: 'root',
})
export class ChackPlateformService {

  constructor(@Inject(PLATFORM_ID) private id: Object) {}

isPlateformBrowser():boolean {

  if(isPlatformBrowser(this.id)){
    return true;
  }else{
    return false;
  }

}

}
