import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { catchError } from 'rxjs';
import { MasterService } from '../services/master.service';
import { InvoiceType } from '../types/types';

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './invoices.component.html',
  styles: [],
})
export class InvoicesComponent implements OnInit {
  mstrService = inject(MasterService);
  invoicesList = signal<InvoiceType[]>([]);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.mstrService
      .getInvoicesFromApi()
      .pipe(
        catchError((err) => {
          console.error(err);
          throw err;
        })
      )
      .subscribe((data) => {
        this.invoicesList.set(data);
        console.log('Invoices loaded:', this.invoicesList());
      });
  }

  get invoices() {
    return this.invoicesList();
  }

  editInvoice(id: number) {
    this.router.navigateByUrl(`/user/invoices/updateinvoice/${id}`);
  }

  deleteInvoice(id: number) {
    this.router.navigateByUrl(`/user/invoices/deleteinvoice/${id}`);
  }

  logOut() {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/user/login');
  }
}
