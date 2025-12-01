import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { CommonModule } from '@angular/common';

export const AppRoutes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) },
  { path: 'produto', loadComponent: () => import('./components/produtos/produtos.component').then(m => m.ProdutosComponent) },
  { path: 'pagamento', loadComponent: () => import('./components/pagamentos/pagamentos.component').then(m => m.PagamentosComponent) },
  { path: 'pedido', loadComponent: () => import('./components/pedidos/pedidos.component').then(m => m.PedidosComponent) },
  { path: 'entrega', loadComponent: () => import('./components/entregas/entregas.component').then(m => m.EntregasComponent) },
  { path: 'produto/criar', loadComponent: () => import('./components/produtos/produto-novo.component').then(m => m.ProdutoNovoComponent) },
  { path: 'produto/atualizar/:id', loadComponent: () => import('./components/produtos/produto-editar.component').then(m => m.AtualizarProdutoComponent )},
];
