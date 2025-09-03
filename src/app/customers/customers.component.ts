import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { catchError } from 'rxjs';
import { MasterService } from '../services/master.service';
import { CustomerType } from '../types/types';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './customers.component.html',
  styles: [],
})
export class CustomersComponent implements OnInit {
  mstrService = inject(MasterService);
  customersList = signal<Array<CustomerType>>([]);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.mstrService
      .getCustomersFromApi()
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      )
      .subscribe((data) => {
        this.customersList.set(data);
        console.log(this.customersList());
      });
  }

  editCustomer(id: number) {
    this.router.navigateByUrl(`/user/customers/updatecustomer/${id}`);
  }

  deleteCustomer(id: number) {
    this.router.navigateByUrl(`/user/customers/deletecustomer/${id}`);
  }

  logOut() {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/user/login');
  }
}
