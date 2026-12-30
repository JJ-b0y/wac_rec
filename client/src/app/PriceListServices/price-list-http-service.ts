// item.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PriceListInterface } from './price-list-interface';

@Injectable({ providedIn: 'root' })
export class PriceListItemService {
  baseUrl: string = "/api/price-list";

  constructor(private http: HttpClient) {}

  getItems(): Observable<PriceListInterface[]> {
    return this.http.get<PriceListInterface[]>(this.baseUrl);
  }

  addItem(item: PriceListInterface): Observable<PriceListInterface> {
    return this.http.post<PriceListInterface>(this.baseUrl, item);
  }

  updateItem(item: PriceListInterface): Observable<PriceListInterface> {
    return this.http.put<PriceListInterface>(`${this.baseUrl}/${item.id}`, item);
  }

  deleteItem(id: number): Observable<PriceListInterface> {
    return this.http.delete<PriceListInterface>(`${this.baseUrl}/${id}`);
  }
}