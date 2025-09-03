import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { CustomerType } from '../../types/types';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-updatecustomer',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './updatecustomer.component.html',
  styles: ``,
})
export class UpdatecustomerComponent implements OnInit {
  mstrService = inject(MasterService);
  id!: number;
  onEditCustomer!: CustomerType;
  updateCustomerInfo!: FormGroup;

  constructor(
    private activeroute: ActivatedRoute,
    private builder: FormBuilder,
    private route: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.activeroute.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      console.log('Editing customer with id:', this.id);

      this.mstrService.getCustomerFromApiById(this.id).subscribe({
        next: (res) => {
          this.onEditCustomer = res;
          console.log('Customer data:', this.onEditCustomer);
          this.updateCustomerInfo = this.builder.group({
            title: this.builder.control(this.onEditCustomer.title),
            address: this.builder.control(this.onEditCustomer?.address),
            email: this.builder.control(this.onEditCustomer?.email),
          });
        },
      });
    }
  }

  updateCustomer() {
    this.mstrService
      .updateCustomerInApi(this.id, this.updateCustomerInfo.value)
      .subscribe({
        next: (res) => {
          console.log('Customer updated successfully:', res);
          this.route.navigateByUrl('/user/customers');
        },
        error: (err) => {
          console.error('Error updating customer:', err);
        },
      });
  }
}
