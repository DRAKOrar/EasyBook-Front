import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Reservation } from '../models/models';
import { environment } from './../../../environments/environments';
@Injectable({
  providedIn: 'root'
})
export class ReservationsService {
 private base = `${environment.apiBaseUrl}/api/reservations`;
  constructor(private http: HttpClient) {}
  list() { return this.http.get<Reservation[]>(this.base); }
  create(body: Reservation) { return this.http.post<Reservation>(this.base, body); }
  checkIn(id: number) { return this.http.put<Reservation>(`${this.base}/${id}/checkin`, {}); }
  checkOut(id: number) { return this.http.put<Reservation>(`${this.base}/${id}/checkout`, {}); }
}
