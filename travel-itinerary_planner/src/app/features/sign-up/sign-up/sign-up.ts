import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sign-up',
  imports: [FormsModule, RouterLink],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {

  user = {
    name:     '',
    email:    '',
    password: '',
    confirmPassword: ''
  };

  showPassword        = false;
  showConfirmPassword = false;
  isLoading           = false;
  errorMsg            = '';

  auth   = inject(AuthService);
  router = inject(Router);

  onSubmit(myform: any) {
    this.errorMsg = '';

    if (!this.user.name || !this.user.email || !this.user.password || !this.user.confirmPassword) {
      this.errorMsg = 'Please fill in all fields.';
      return;
    }
    if (this.user.password.length < 6) {
      this.errorMsg = 'Password must be at least 6 characters.';
      return;
    }
    if (this.user.password !== this.user.confirmPassword) {
      this.errorMsg = 'Passwords do not match.';
      return;
    }
    if (this.auth.emailExists(this.user.email)) {
      this.errorMsg = 'Email already registered. Please login.';
      return;
    }

    this.isLoading = true;
    setTimeout(() => {
      this.auth.signup({
        name:     this.user.name,
        email:    this.user.email,
        password: this.user.password
      });
      this.isLoading = false;
      this.router.navigate(['/login']);
    }, 800);
  }
}