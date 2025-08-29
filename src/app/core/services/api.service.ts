import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Item } from '../models/item.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class ApiService {
  private base = `${environment.apiUrl}/items`;
  constructor(private http: HttpClient) {}

  list(): Observable<Item[]> { return this.http.get<Item[]>(this.base); }
  get(id: string): Observable<Item> { return this.http.get<Item>(`${this.base}/${id}`); }

  create(data: Partial<Item>, file?: File) {
    const form = new FormData();
    form.append('title', String(data.title ?? ''));
    form.append('description', String(data.description ?? ''));
    if (file) form.append('photo', file);
    return this.http.post<Item>(this.base, form);
  }

  update(id: string, data: Partial<Item>, file?: File) {
    const form = new FormData();
    if (data.title != null) form.append('title', String(data.title));
    if (data.description != null) form.append('description', String(data.description));
    if (file) form.append('photo', file);
    return this.http.patch<Item>(`${this.base}/${id}`, form);
  }

  delete(id: string) { return this.http.delete(`${this.base}/${id}`); }
}
