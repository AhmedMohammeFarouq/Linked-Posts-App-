import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Idata } from '../../../shared/models/idata';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, RouterLinkActive, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  ngOnInit() {
    console.log('LoginComponent initialized');
  }
  isLogin: WritableSignal<boolean> = signal<boolean>(false);
  errMsg: WritableSignal<string> = signal<string>('');
  authService: AuthService = inject(AuthService);
  router: Router = inject(Router);
  userData: WritableSignal<any> = signal<any>(null);
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  onSubmit() {
    console.log('this is form login componetns');
    console.log(this.loginForm);


    if (this.loginForm.valid) {
      this.isLogin.set(true);
      this.authService.signin(this.loginForm.value as Idata).subscribe({
        next: (res) => {
          this.isLogin.set(false);
          this.userData.set(res.data);
          localStorage.setItem('userToken', res.data.token);
          this.router.navigate(['/home']);
          this.authService.decodedUserData();
          console.log(res);
        },
        error: (err) => {
          this.errMsg.set(err.error.message);
          this.isLogin.set(false);
          console.log(err);
        },
      });
    }
  }
}
