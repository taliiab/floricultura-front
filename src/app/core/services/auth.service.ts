import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';

interface DadosLogin {
  email: string;
  senha: string;
}

interface DadosToken {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  login(credentials: DadosLogin): Observable<DadosToken> {
    return this.http.post<DadosToken>(`${this.base}/login`, credentials)
      .pipe(
        tap(res => {
          if (res?.token) {
            localStorage.setItem('token', res.token);
          }
        })
      );
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  get isLoggedIn(): boolean {
    return !!this.getToken();
  }
  
}
