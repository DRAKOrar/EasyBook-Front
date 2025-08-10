import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CleaningTask, Incident } from '../models/models';
import { environment } from './../../../environments/environments';
@Injectable({
  providedIn: 'root'
})
export class CleaningSecurityService {
private clean = `${environment.apiBaseUrl}/api/cleaning`;
  private sec = `${environment.apiBaseUrl}/api/security`;
  constructor(private http: HttpClient) {}
  // Cleaning
  listTasks() { return this.http.get<CleaningTask[]>(this.clean); }
  createTask(body: CleaningTask) { return this.http.post<CleaningTask>(this.clean, body); }
  updateTask(id: number, body: CleaningTask) { return this.http.put<CleaningTask>(`${this.clean}/${id}`, body); }
  // Security
  listIncidents() { return this.http.get<Incident[]>(this.sec); }
  reportIncident(body: Incident) { return this.http.post<Incident>(this.sec, body); }
  assignIncident(id: number, assignedToUserId: number) { return this.http.put<Incident>(`${this.sec}/${id}/assign`, { assignedToUserId }); }
  selfAssignIncident(id: number, assignedToUserId: number) { return this.http.put<Incident>(`${this.sec}/${id}/assign/self`, { assignedToUserId }); }
  resolveIncident(id: number) { return this.http.put<Incident>(`${this.sec}/${id}/resolve`, {}); }
}
