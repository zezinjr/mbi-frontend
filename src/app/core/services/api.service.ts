import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {ConfigService} from './config.service';
import {Observable} from 'rxjs';


export type IQueryParams = Record<string, string | number | boolean | undefined>;

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private httpClient = inject(HttpClient);
  private configService = inject(ConfigService);

  get<T>(
    endpoint: string,
    params?:
      | HttpParams
      | Record<string, string | number | boolean | readonly (string | number | boolean)[]>
  ): Observable<T> {
    const baseUrl = this.configService.getApiBaseUrl();
    return this.httpClient.get<T>(`${baseUrl}/${endpoint}`, {
      params,
    });
  }
  post<T>(endpoint: string, body: object): Observable<T> {
    const baseUrl = this.configService.getApiBaseUrl();
    return this.httpClient.post<T>(`${baseUrl}/${endpoint}`, body);
  }
  put<T>(endpoint: string, body: object, id: number | string): Observable<T> {
    const baseUrl = this.configService.getApiBaseUrl();
    return this.httpClient.put<T>(`${baseUrl}/${endpoint}/${id}`, body);
  }
  delete<T>(endpoint: string): Observable<T> {
    const baseUrl = this.configService.getApiBaseUrl();
    return this.httpClient.delete<T>(`${baseUrl}/${endpoint}`);
  }
  update<T>(endpoint: string, body: object): Observable<T> {
    const baseUrl = this.configService.getApiBaseUrl();
    return this.httpClient.put<T>(`${baseUrl}/${endpoint}`, body);
  }
}
