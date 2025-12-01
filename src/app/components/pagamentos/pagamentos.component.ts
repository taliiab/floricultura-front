import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagamentos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagamentos.component.html',
  styleUrls: ['./pagamentos.component.css']
})
export class PagamentosComponent implements OnInit {
  pagamentos: any[] = [];
  carregando: boolean = false;
  erro: boolean = false;

  constructor(
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarPagamentos();
  }

  carregarPagamentos() {
    this.carregando = true;
    this.erro = false;

    this.api.getPagamentos().subscribe({
      next: (res: any[]) => {
        this.pagamentos = res;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao carregar pagamentos', err);
        this.erro = true;
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  editarPagamento(pagamento: any) {
    this.router.navigate([`/pagamento/atualizar/${pagamento.id}`]);
  }

  trackById(index: number, pagamento: any) {
    return pagamento.id;
  }

  voltar() {
    this.router.navigate(['/home']);
  }
}
