import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  public email: string = '';
  public senha: string = '';
  public loginFailed: boolean = false;
  public loginInProgress: boolean = false;

  constructor(
    public authService: AuthService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  onLogin() {
    this.loginFailed = false;          // reset erro
    this.loginInProgress = true;       // login em andamento
    this.cd.detectChanges();           // força atualização imediata da view

    this.authService.login({ email: this.email, senha: this.senha })
      .subscribe({
        next: () => {
          this.loginInProgress = false;
          this.router.navigate(['/home']);
        },
        error: () => {
          this.loginInProgress = false;
          this.loginFailed = true;    // mostra erro imediatamente
          this.cd.detectChanges();    // força atualização da view
        }
      });
  }
}
