import { environment } from './../../../environments/environments';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Room } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class RoomsService {

   private base = `${environment.apiBaseUrl}/api/rooms`;
  constructor(private http: HttpClient) {}
  list() { return this.http.get<Room[]>(this.base); }
  get(id: number) { return this.http.get<Room>(`${this.base}/${id}`); }
  create(body: Room) { return this.http.post<Room>(this.base, body); }
  update(id: number, body: Room) { return this.http.put<Room>(`${this.base}/${id}`, body); }
  delete(id: number) { return this.http.delete<void>(`${this.base}/${id}`); }
}
