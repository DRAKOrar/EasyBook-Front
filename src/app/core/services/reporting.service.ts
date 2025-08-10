import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DashboardMetrics } from '../models/models';
import { environment } from './../../../environments/environments';
@Injectable({
  providedIn: 'root'
})
export class ReportingService {
private base = `${environment.apiBaseUrl}/api/reporting`;
  constructor(private http: HttpClient) {}
  dashboard(from: string, to: string, mode: 'nights'|'days'='nights') {
    return this.http.get<DashboardMetrics>(`${this.base}/dashboard`, { params: { from, to, mode } });
  }
  exportPdf(from: string, to: string, mode: 'nights'|'days'='nights') {
    return this.http.get(`${this.base}/export/pdf`, { params: { from, to, mode }, responseType: 'blob' });
  }
  exportExcel(from: string, to: string, mode: 'nights'|'days'='nights') {
    return this.http.get(`${this.base}/export/excel`, { params: { from, to, mode }, responseType: 'blob' });
  }
}
