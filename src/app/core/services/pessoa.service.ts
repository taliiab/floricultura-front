import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Pessoa {
  id?: number;
  nome?: string;
  cpf?: string;
  email?: string;
  senha?: string;
}

@Injectable({ providedIn: 'root' })
export class PessoaService {
  private base = `${environment.apiUrl}/pessoa`;

  constructor(private http: HttpClient) {}

  novo(pessoa: Pessoa) { return this.http.post<Pessoa>(`${this.base}/novo`, pessoa); }

  listar(): Observable<Pessoa[]> { return this.http.get<Pessoa[]>(`${this.base}/listar`); }

  buscarPorId(id: number): Observable<Pessoa> { return this.http.get<Pessoa>(`${this.base}/buscar/${id}`); }

  atualizar(id: number, pessoa: Pessoa) { return this.http.put<Pessoa>(`${this.base}/atualizar/${id}`, pessoa); }

  excluir(id: number) { return this.http.delete<void>(`${this.base}/excluir/${id}`); }

  buscarPorCpf(cpf: string) { return this.http.get<Pessoa>(`${this.base}/buscar/cpf/${cpf}`); }

  buscarPorEmail(email: string) { return this.http.get<Pessoa>(`${this.base}/buscar/email/${encodeURIComponent(email)}`); }
}
