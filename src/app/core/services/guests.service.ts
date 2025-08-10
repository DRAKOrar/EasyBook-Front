import { environment } from './../../../environments/environments';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Guest } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class GuestsService {
 private base = `${environment.apiBaseUrl}/api/guests`;
  constructor(private http: HttpClient) {}
  list() { return this.http.get<Guest[]>(this.base); }
  create(body: Guest) { return this.http.post<Guest>(this.base, body); }
  get(id: number) { return this.http.get<Guest>(`${this.base}/${id}`); }
  update(id: number, body: Guest) { return this.http.put<Guest>(`${this.base}/${id}`, body); }
  delete(id: number) { return this.http.delete<void>(`${this.base}/${id}`); }
}
