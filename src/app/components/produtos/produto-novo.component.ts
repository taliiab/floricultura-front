import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-produto-novo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './produto-novo.component.html',
  styleUrls: ['./produto-novo.component.css']
})
export class ProdutoNovoComponent implements OnInit {
  produtoForm!: FormGroup;
  carregando: boolean = false;
  erro: string = '';

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.produtoForm = this.fb.group({
      nome: ['', Validators.required],
      descricao: [''],
      preco: [0, [Validators.required, Validators.min(0)]],
      estoque: [0, [Validators.required, Validators.min(0)]]
    });
  }

  criarProduto() {
    if (this.produtoForm.invalid) return;

    this.carregando = true;
    this.erro = '';

    this.api.criarProduto(this.produtoForm.value).subscribe({
      next: () => {
        this.carregando = false;
        alert('Produto criado com sucesso!');
        this.router.navigate(['/produto']);
      },
      error: (err) => {
        console.error('Erro ao criar produto', err);
        this.erro = 'Não foi possível criar o produto. Tente novamente.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  cancelar() {
    this.router.navigate(['/produto']);
  }
}
