import { CommonModule } from '@angular/common';
import { AuthService } from './../services/auth.service';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm: FormGroup;
  image: any;

  constructor(private fb: FormBuilder, private auserv: AuthService, private router: Router) {

    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      about: ['', Validators.required]
    });
  }

  select(event: any) {
    this.image = event.target.files[0];
  }

  register() {
    if (this.registerForm.invalid) return;

    const formData = new FormData();
    formData.append('name', this.registerForm.get('name')?.value);
    formData.append('lastname', this.registerForm.get('lastname')?.value);
    formData.append('email', this.registerForm.get('email')?.value);
    formData.append('password', this.registerForm.get('password')?.value);
    formData.append('about', this.registerForm.get('about')?.value);
    formData.append('image', this.image);

    this.auserv.register(formData).subscribe({
      next: res => {
        console.log(res);
        this.router.navigate(['/login']);
      },
      error: err => console.log(err)
    });
  }
}
