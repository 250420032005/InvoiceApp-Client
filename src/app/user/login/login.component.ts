import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './login.component.html',
  styles: ``,
  providers: [AccountService],
})
export class LoginComponent implements OnInit {
  accService = inject(AccountService);
  user!: FormGroup;

  constructor(private builder: FormBuilder, private route: Router) {}

  ngOnInit(): void {
    this.user = this.builder.group({
      userNameOrEmail: this.builder.control('', [Validators.required]),
      password: this.builder.control('', [Validators.required]),
    });
  }

  onSubmit() {
    if (this.user.valid) {
      localStorage.clear();
      this.accService.postUserToApi(this.user.value).subscribe({
        next: (res: any) => {
          localStorage.setItem('token', res.token);
          console.log('Login successful:', res);
          this.route.navigateByUrl('/user/invoices');
        },
        error: (err) => {
          console.error('Login failed:', err);
          // Handle error appropriately
        },
      });
    } else {
      console.log('Form is invalid:', this.user.errors);
    }
  }
}
