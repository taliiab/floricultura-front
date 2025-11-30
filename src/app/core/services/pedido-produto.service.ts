import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface PedidoProduto { 
    id?: number; 
    pedidoId?: number; 
    produtoId?: number; 
    quantidade?: number;
    precoUnitario?: number;
}

@Injectable({ providedIn: 'root' })
export class PedidoProdutoService {
  private base = `${environment.apiUrl}/pedido-produto`;

  constructor(private http: HttpClient) {}

  listar(): Observable<PedidoProduto[]> { return this.http.get<PedidoProduto[]>(`${this.base}/listar`); }

  buscar(id: number): Observable<PedidoProduto> { return this.http.get<PedidoProduto>(`${this.base}/buscar/${id}`); }

  listarPorPedido(pedidoId: number): Observable<PedidoProduto[]> { return this.http.get<PedidoProduto[]>(`${this.base}/pedido/${pedidoId}`); }

  criar(item: PedidoProduto): Observable<void> { return this.http.post<void>(`${this.base}/criar`, item); }

  atualizar(item: PedidoProduto): Observable<void> { return this.http.put<void>(`${this.base}/atualizar`, item); }

  deletar(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/excluir/${id}`); }
}
