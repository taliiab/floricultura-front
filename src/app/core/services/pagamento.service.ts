import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Pagamento { 
    id?: number; 
    status?: string;
}

@Injectable({ providedIn: 'root' })
export class PagamentoService {
  private base = `${environment.apiUrl}/pagamento`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Pagamento[]> { return this.http.get<Pagamento[]>(`${this.base}/listar`); }

  buscar(id: number): Observable<Pagamento> { return this.http.get<Pagamento>(`${this.base}/buscar/${id}`); }

  criar(pag: Pagamento): Observable<Pagamento> { return this.http.post<Pagamento>(`${this.base}/criar`, pag); }

  atualizar(pag: Pagamento): Observable<Pagamento> {
    if (pag.id) return this.http.put<Pagamento>(`${this.base}/atualizar/${pag.id}`, pag);
    return this.http.put<Pagamento>(`${this.base}/atualizar`, pag);
  }

  deletar(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/excluir/${id}`); }

  listarPorStatus(status: string): Observable<Pagamento[]> { return this.http.get<Pagamento[]>(`${this.base}/status/${encodeURIComponent(status)}`); }
}
