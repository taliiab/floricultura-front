// src/app/components/pedidos/pedidos.component.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pedidos.component.html',
  styleUrls: ['./pedidos.component.css']
})
export class PedidosComponent implements OnInit {
  pedidos: any[] = [];
  carregando: boolean = false;
  erro: boolean = false;

  constructor(
    private api: ApiService, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarPedidos();
  }

  carregarPedidos() {
    this.carregando = true;
    this.erro = false;

    this.api.getPedidos().subscribe({
      next: (res: any[]) => {
        console.log('Pedidos recebidos:', res);
        this.pedidos = res;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao carregar pedidos', err);
        this.erro = true;
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  voltar() {
    this.router.navigate(['/home']); // volta para a tela inicial
  }

  trackById(index: number, pedido: any) {
    return pedido.id;
  }
}
