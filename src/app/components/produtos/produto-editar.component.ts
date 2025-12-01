import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-atualizar-produto',
  standalone: true,
  templateUrl: './produto-editar.component.html',
  styleUrls: ['./produto-editar.component.css'],
  imports: [CommonModule, FormsModule]
})
export class AtualizarProdutoComponent implements OnInit {

  produto: any = {
    id: null,
    nome: '',
    descricao: '',
    preco: null,
    estoque: null
  };

  carregando = false;
  erro = false;
  mensagemErro = '';

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarProduto();
  }

  carregarProduto() {
    this.carregando = true;
    this.erro = false;

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getProdutoById(id).subscribe({
      next: (res) => {
        this.produto = res;
        this.carregando = false;
        this.cdr.detectChanges(); // força atualização
      },
      error: (err) => {
        console.error('Erro ao carregar produto', err);
        this.erro = true;
        this.mensagemErro = 'Erro ao carregar o produto.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  atualizar() {
    this.carregando = true;

    this.api.atualizarProduto(this.produto.id, this.produto).subscribe({
      next: () => {
        alert('Produto atualizado com sucesso!');
        this.carregando = false;
        this.cdr.detectChanges();

        this.router.navigate(['/produto']); // volta para listagem
      },
      error: (err) => {
        console.error('Erro ao atualizar', err);
        alert('Erro ao atualizar o produto.');
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  voltar() {
    this.router.navigate(['/produto']);
  }
}
