import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpParamsUtil } from 'src/app/core/utils/http-params.utils';

export abstract class HttpService<T> {
  http: HttpClient;
  httpParamUtil: HttpParamsUtil;

  constructor(client: HttpClient) {
    this.http = client;
    this.httpParamUtil = new HttpParamsUtil();
  }

  get<T>(url: string, httpParams?: T): Observable<any> {
    const params: HttpParams = this.httpParamUtil.generateHttpParams(
      httpParams as Object
    );

    return this.http.get<T>(`${url}`, { params: params });
  }

  getWithoutParam<T>(url: string): Observable<any> {
    return this.http.get<T>(`${url}`);
  }

  getCustomUrl<T>(url: string): Observable<any> {
    return this.http.get<T>(`${url}`);
  }

  getCustomUrlWithHeader<T>(url: string, headers: any): Observable<any> {
    return this.http.get<T>(`${url}`, headers);
  }

  post<T>(url: string, requestBody: T): Observable<any> {
    return this.http.post<T>(`${url}`, requestBody);
  }

  postCustomUrl<T>(url: string, requestBody: T): Observable<any> {
    return this.http.post<T>(`${url}`, requestBody);
  }

  put<T>(url: string, id: number | string, requestBody: T): Observable<any> {
    return this.http.put<T>(`${url}/${id}`, requestBody);
  }

  patch<T>(url: string, id: number, requestBody: T): Observable<any> {
    return this.http.patch<T>(`${url}/${id}`, requestBody);
  }

  delete<T>(url: string, id: number | string): Observable<any> {
    return this.http.delete<T>(`${url}/${id}`);
  }
}
