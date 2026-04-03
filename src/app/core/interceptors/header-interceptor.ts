import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  if (localStorage.getItem('userSocialToken')) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${localStorage.getItem('userSocialToken')}`,
      },
    });
  }
  return next(req);
};
