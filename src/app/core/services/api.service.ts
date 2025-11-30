import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getHeaders() {
  const token = this.auth.getToken();
  console.log('Token enviado:', token); // <-- veja no console do navegador
  return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
}


  getProdutos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/produto/listar`, this.getHeaders());
  }

  getPedidos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/pedido/listar`, this.getHeaders());
  }

  getPagamentos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/pagamento/listar`, this.getHeaders());
  }

  getEntregas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/entrega/listar`, this.getHeaders());
  }
}
