import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../core/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  msgError: string = '';
  msgSuccess: string = '';
  loading: boolean = false;
  registerSubscription: Subscription = new Subscription();
  registerForm: FormGroup = new FormGroup(
    {
      name: new FormControl('', [
        Validators.required,
        Validators.maxLength(20),
        Validators.minLength(3),
      ]),

      username: new FormControl(''),
      email: new FormControl('', [Validators.required, Validators.email]),
      dateOfBirth: new FormControl('', [Validators.required]),
      gender: new FormControl('', [Validators.required]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ]),
      rePassword: new FormControl('', [Validators.required]),
    },
    { updateOn: 'submit', validators: [this.confirmPassword] },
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

  showPassword(element: HTMLInputElement): void {
    if (element.type === 'password') {
      element.type = 'text';
    } else {
      element.type = 'password';
    }
  }

  submitForm(): void {
    if (this.registerForm.valid) {
      this.loading = true;

      this.registerSubscription.unsubscribe();
      // view data
      console.log(this.registerForm.value);

      this.registerSubscription = this.authService.signUp(this.registerForm.value).subscribe({
        next: (response) => {
          if (response.success) {
            console.log('Registration successful');
            console.log(response);
            this.msgSuccess = 'Registration successful! Please log in.';
            console.log('====================================');
            console.log(this.msgSuccess);
            console.log('====================================');
            // and navegate to login page
            this.router.navigate(['/login']);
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
      this.registerForm.markAllAsTouched();
    }
  }
}
