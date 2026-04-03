import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  // req

  return next(req).pipe(
    catchError((err) => {
      // in futuer make toaster for error
      console.log('====================================');
      console.log('this error catch fron Intercepor Error = ' + err);
      console.log('====================================');

      return throwError(() => err);
    }),
  );
};
