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
  selector: 'app-appdatecustomer',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './deletecustomer.component.html',
  styles: ``,
})
export class DeletecustomerComponent implements OnInit {
  mstrService = inject(MasterService);
  id!: number;
  onDeleteCustomer!: CustomerType;

  constructor(private activeroute: ActivatedRoute, private route: Router) {}

  ngOnInit(): void {
    const idParam = this.activeroute.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      console.log('Deleting customer with id:', this.id);

      this.mstrService.getCustomerFromApiById(this.id).subscribe({
        next: (res) => {
          this.onDeleteCustomer = res;
        },
      });
    }
  }

  deleteCustomer(id: number) {
    this.mstrService.deleteCustomerFromApi(id).subscribe({
      next: (res) => {
        console.log('Customer deleted successfully');
        this.route.navigateByUrl('/user/customers');
      },
      error: (err) => {
        console.error('Error deleting customer:', err);
      },
    });
  }
}
