import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {ApiService, IQueryParams} from '../../../core/services/api.service';
import {IPaginatedResult} from '../../../shared/dtos/produtos.dto';

@Injectable({
  providedIn: 'root'
})
export class ProdutosService {
  private readonly apiService = inject(ApiService);

  constructor() { }


  getAll<T>(endpoint: string, params?: IQueryParams): Observable<T[]> {
    const queryString = this.buildQueryString(params);
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.apiService.get<T[]>(url);
  }


  editProduct<IProdutoDto>(endpoint: string, data: any): Observable<IProdutoDto> {
    return this.apiService.update<IProdutoDto>(endpoint, data);
  }

  getPaginated<T>(endpoint: string, params?: IQueryParams): Observable<IPaginatedResult<T>> {
    const queryString = this.buildQueryString(params);
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.apiService.get<IPaginatedResult<T>>(url);
  }

  protected buildQueryString(params?: IQueryParams): string {
    if (!params) return '';

    const filteredParams = Object.entries(params)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&');

    return filteredParams;
  }


}
