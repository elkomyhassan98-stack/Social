import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  let token = localStorage.getItem('userToken')
  if (token) {
    if (!req.url.includes('signin') || req.url.includes('signup')) {
      req = req.clone({
        setHeaders: {
          AUTHORIZATION: `Bearer ${localStorage.getItem('userToken')}`
        }
      })
    }
  }
  return next(req);
};
