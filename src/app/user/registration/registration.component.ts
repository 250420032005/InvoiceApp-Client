import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './registration.component.html',
  styles: ``,
  providers: [AccountService],
})
export class RegistrationComponent implements OnInit {
  accService = inject(AccountService);
  newUser!: FormGroup;

  constructor(private builder: FormBuilder, private route: Router) {}

  ngOnInit(): void {
    this.newUser = this.builder.group(
      {
        fullName: this.builder.control('', [
          Validators.required,
          Validators.minLength(2),
        ]),
        userName: this.builder.control('', [
          Validators.required,
          Validators.minLength(3),
        ]),
        email: this.builder.control('', [
          Validators.required,
          Validators.email,
        ]),
        password: this.builder.control('', [
          Validators.required,
          Validators.minLength(6),
        ]),
        confirmPassword: this.builder.control('', [Validators.required]),
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (
      password &&
      confirmPassword &&
      password.value !== confirmPassword.value
    ) {
      return { passwordMismatch: true };
    }
    return null;
  }

  onSubmit() {
    if (this.newUser.valid) {
      this.accService.postNewUserToApi(this.newUser.value).subscribe({
        next: (res: any) => {
          localStorage.clear();
          this.accService.postUserToApi({
            userNameOrEmail: this.newUser.value.userName,
            password: this.newUser.value.password,
          });
          this.route.navigateByUrl('/user/invoices');
        },
        error: (err) => {
          console.error('Registration failed:', err);
          // Handle error appropriately
        },
      });
    } else {
      console.log('Form is invalid:', this.newUser.errors);
    }
  }
}
