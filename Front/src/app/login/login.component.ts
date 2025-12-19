import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  constructor(private fb: FormBuilder, private auserv: AuthService, private router: Router) {  }

  token: any
  login() {
    if (this.loginForm.valid) {
      this.auserv.login(this.loginForm.value).subscribe(
        res => {
         this.token = res
          localStorage.setItem('token', this.token.mytoken)
          this.router.navigate(['/home'])
        },
        err => console.error(err)
      );
    }
  }
}
