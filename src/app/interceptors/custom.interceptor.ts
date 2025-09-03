import { HttpInterceptorFn } from '@angular/common/http';

export const customInterceptor: HttpInterceptorFn = (req, next) => {
  const logToken = localStorage.getItem('token');
  if (logToken !== null) {
    const newReqData = req.clone({
      setHeaders: {
        Authorization: `Bearer ${logToken}`,
      },
    });
    return next(newReqData);
  } else {
    return next(req);
  }
};
