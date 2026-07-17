import { HttpInterceptorFn } from '@angular/common/http';
import { ChackPlateformService } from '../../../features/services/chackPlateform/chack-plateform.service';
import { inject } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  const chackPlateformService: ChackPlateformService = inject(ChackPlateformService);

  if(chackPlateformService.isPlateformBrowser()){
     req = req.clone({
    headers: req.headers.set('Token', localStorage.getItem('userToken') || ''),
  });
  }

  return next(req);
};
