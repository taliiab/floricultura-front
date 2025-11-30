import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Produto {
  id?: number;
  nome?: string;
  descricao?: string;
  preco?: number;
  estoque?: number;
}

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private base = `${environment.apiUrl}/produto`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Produto[]> { return this.http.get<Produto[]>(`${this.base}/listar`); }

  buscarPorId(id: number): Observable<Produto> { return this.http.get<Produto>(`${this.base}/buscar/id/${id}`); }

  listarPorNome(nome: string): Observable<Produto[]> { return this.http.get<Produto[]>(`${this.base}/listar/nome/${encodeURIComponent(nome)}`); }

  criar(produto: Produto): Observable<Produto> { return this.http.post<Produto>(`${this.base}/criar`, produto); }

  atualizar(produto: Produto): Observable<Produto> {
    // tenta a rota com /atualizar/{id} se existir, caso contrário usa /atualizar com body contendo id
    if (produto.id) {
      return this.http.put<Produto>(`${this.base}/atualizar/${produto.id}`, produto);
    }
    return this.http.put<Produto>(`${this.base}/atualizar`, produto);
  }

  deletar(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/excluir/${id}`); }
}
