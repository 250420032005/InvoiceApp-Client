import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
  FormArray,
} from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MasterService } from '../../services/master.service';

@Component({
  selector: 'app-createcustomer',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],

  templateUrl: './createcustomer.component.html',
  styles: ``,
})
export class CreatecustomerComponent implements OnInit {
  newCustomerForm!: FormGroup;
  mstrService = inject(MasterService);

  constructor(private builder: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.newCustomerForm = this.builder.group({
      title: this.builder.control('', [Validators.required]),
      address: this.builder.control('', [Validators.required]),
      email: this.builder.control('', [Validators.required]),
    });
  }

  onSubmit() {
    this.mstrService
      .postNewCustomerToApi(this.newCustomerForm.value)
      .subscribe({
        next: (res) => {
          console.log('Customer created successfully:', res);
          this.router.navigateByUrl('/user/customers');
        },
        error: (err) => {
          console.error('Error creating customer:', err);
        },
      });
  }
}
