import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {

  email:    string = '';
  password: string = '';

  showPassword = false;
  isLoading    = false;
  errorMsg     = '';

  auth   = inject(AuthService);
  router = inject(Router);

  onLogin() {
    this.errorMsg = '';

    if (!this.email || !this.password) {
      this.errorMsg = 'Please fill in all fields.';
      return;
    }

    this.isLoading = true;
    setTimeout(() => {
      if (this.auth.login(this.email, this.password)) {
        this.isLoading = false;
        this.router.navigate(['']);
      } else {
        this.isLoading = false;
        this.errorMsg = 'Invalid email or password. Please try again.';
      }
    }, 800);
  }
}