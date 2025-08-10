import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environments';
import { jwtDecode}  from 'jwt-decode';

type TokenPayload = { sub: string; roles: string[]; exp?: number };

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _token = signal<string | null>(localStorage.getItem('token'));
  private _username = signal<string | null>(null);
  private _roles = signal<string[]>([]);

  constructor(private http: HttpClient) {
    const t = this._token();
    if (t) this.decode(t);
  }

  login(username: string, password: string) {
    return this.http.post<{ token: string }>(`${environment.apiBaseUrl}/api/auth/login`, { username, password });
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
    this._token.set(token);
    this.decode(token);
  }

  decode(token: string) {
    try {
      const payload = jwtDecode<TokenPayload>(token);
      this._username.set(payload.sub);
      this._roles.set(Array.isArray(payload.roles) ? payload.roles : []);
    } catch { this.logout(); }
  }

  logout() {
    localStorage.removeItem('token');
    this._token.set(null);
    this._username.set(null);
    this._roles.set([]);
  }

  isAuthenticated() { return !!this._token(); }
  token() { return this._token(); }
  username() { return this._username(); }
  roles() { return this._roles(); }
}
