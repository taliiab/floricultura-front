import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent implements OnInit {
  produtos: any[] = [];
  carregando: boolean = false;
  erro: boolean = false;
  mensagemErro: string = '';

  constructor(
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.carregando = true;
    this.erro = false;

    this.api.getProdutos().subscribe({
      next: (res: any[]) => {
        this.produtos = res;
        this.carregando = false;
        this.cdr.detectChanges(); // força atualização imediata
      },
      error: (err) => {
        console.error('Erro ao carregar produtos', err);
        this.erro = true;
        this.mensagemErro = 'Erro ao carregar produtos. Tente novamente mais tarde.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  adicionarProduto() {
    this.router.navigate(['/produto/criar']); // navega para a tela de adicionar
  }

  editarProduto(produto: any) {
    this.router.navigate([`/produto/atualizar/${produto.id}`]); // navega para a tela de edição
  }

  excluirProduto(produto: any) {
    if (!confirm(`Deseja realmente excluir o produto "${produto.nome}"?`)) {
      return;
    }

    this.api.deletarProduto(produto.id).subscribe({
      next: () => {
        // remove o produto da lista
        this.produtos = this.produtos.filter(p => p.id !== produto.id);
        this.cdr.detectChanges(); // força atualização imediata
      },
      error: (err) => {
        console.error('Erro ao excluir produto', err);
        alert('Não foi possível excluir o produto. Tente novamente.');
      }
    });
  }

  voltar() {
    this.router.navigate(['/home']); // volta para a home
  }

  trackById(index: number, produto: any) {
    return produto.id;
  }
}
