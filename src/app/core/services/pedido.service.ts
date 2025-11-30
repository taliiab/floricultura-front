import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Pedido { id?: number; 
    valorTotal?: number; 
    dataPedido?: string;
    status?: string;
}

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private base = `${environment.apiUrl}/pedido`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Pedido[]> { return this.http.get<Pedido[]>(`${this.base}/listar`); }

  buscar(id: number): Observable<Pedido> { return this.http.get<Pedido>(`${this.base}/buscar/${id}`); }

  criar(pedido: Pedido): Observable<void> { return this.http.post<void>(`${this.base}/criar`, pedido); }

  atualizar(pedido: Pedido): Observable<void> { return this.http.put<void>(`${this.base}/atualizar`, pedido); }

  deletar(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/excluir/${id}`); }
}
