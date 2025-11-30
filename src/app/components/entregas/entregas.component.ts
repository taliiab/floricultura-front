import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-entregas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entregas.component.html',
  styleUrls: ['./entregas.component.css']
})
export class EntregasComponent implements OnInit {
  entregas: any[] = [];
  carregando: boolean = false;
  erro: boolean = false;

  constructor(private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.carregarEntregas();
  }

  carregarEntregas() {
    this.carregando = true;
    this.erro = false;

    this.api.getEntregas().subscribe({
      next: (res: any[]) => {
        console.log('Entregas recebidas:', res);
        this.entregas = res;
        this.carregando = false;
        this.cdr.detectChanges(); // força atualização
      },
      error: (err) => {
        console.error('Erro ao carregar entregas', err);
        this.erro = true;
        this.carregando = false;
        this.cdr.detectChanges(); // força atualização
      }
    });
  }

  trackById(index: number, entrega: any) {
    return entrega.id;
  }

  voltar() {
    this.router.navigate(['/home']); // volta para a tela inicial
  }
}
