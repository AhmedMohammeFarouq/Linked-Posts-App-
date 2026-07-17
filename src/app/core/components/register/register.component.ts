import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Idata } from '../../../shared/models/idata';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  isLogin:WritableSignal<boolean> = signal<boolean>(false)
  errMsg:WritableSignal<string> =signal<string>('')
  authService: AuthService = inject(AuthService);
  router:Router = inject(Router);

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]),
    username: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_]+$/)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    dateOfBirth: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required),
    password: new FormControl('', [Validators.required,Validators.pattern(/^[A-Z][a-z0-9]{7,20}$/),]),
    rePassword: new FormControl('', [Validators.required]),
  },this.passwordMatchValidator);

  onSubmit() {
  console.log(this.registerForm);
    if (this.registerForm.valid) {

      this.isLogin.set(true);
      this.authService.signup(this.registerForm.value as Idata).subscribe({
        next: (res) => {
          this.isLogin.set(false);
          localStorage.setItem('userToken',res.data.token);
          this.router.navigate(['/home']);
            this.authService.decodedUserData();
          console.log(res);
        },
        error: (err) => {
          this.errMsg.set(err.error.message || 'An error occurred during registration.');
          this.isLogin.set(false);
          console.log(err);
        },
      });
    }
  }

  passwordMatchValidator(form: AbstractControl) {
    if (form.get('password')?.value === form.get('rePassword')?.value) {
    return null; // Valid
    } else {
      form.get('rePassword')?.setErrors({ notmatch: true });
      return { notmatch: true }; // Invalid
    }
  }
}
