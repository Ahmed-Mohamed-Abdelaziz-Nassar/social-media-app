import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ReactiveFormsModule,
  FormBuilder,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder);

  msgError: string = '';
  msgSuccess: string = '';
  loading: boolean = false;
  loginSubscription: Subscription = new Subscription();

  loginForm: FormGroup = this.formBuilder.group(
    {
      login: ['', [Validators.required, Validators.minLength(3)]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
        ],
      ],
    },
    { updateOn: 'submit' },
  );

  confirmPassword(group: AbstractControl) {
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;
    if (rePassword !== password && rePassword !== '') {
      // set control error
      group.get('rePassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    } else {
      return null;
    }
  }

  submitForm(): void {
    if (this.loginForm.valid) {
      this.loading = true;

      this.loginSubscription.unsubscribe();
      // view data
      console.log(this.loginForm.value);

      this.loginSubscription = this.authService.signIn(this.loginForm.value).subscribe({
        next: (response) => {
          if (response.success) {
            console.log('Login successful');
            console.log(response);

            // save token and user dara
            localStorage.setItem('userSocialToken', response.data.token);
            localStorage.setItem('userSocialData', JSON.stringify(response.data.user));
            // and navegate to login page
            this.router.navigate(['/feed']);
          }
        },
        error: (err) => {
          this.loading = false;

          console.log(err);
          console.log(err.error.message || 'An error occurred during registration');
          this.msgError = err.error.message || 'An error occurred during registration';
          console.log('====================================');
          console.log(this.msgError);
          console.log('====================================');
        },
        complete: () => {
          console.log('Registration request completed');
          this.loading = false;
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
