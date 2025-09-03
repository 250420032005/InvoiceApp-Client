import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { InvoiceType, InvoiceLinesType } from '../../types/types';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-deleteinvoice',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './deleteinvoice.component.html',
  styles: ``,
})
export class DeleteinvoiceComponent implements OnInit {
  mstrService = inject(MasterService);
  id!: number;
  onDeleteInvoice!: InvoiceType;
  onDeleteInvoiceLines!: Array<InvoiceLinesType>;

  constructor(private activeroute: ActivatedRoute, private route: Router) {}

  ngOnInit(): void {
    const idParam = this.activeroute.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      console.log('Deleting invoice with id:', this.id);

      this.mstrService.getInvoicesFromApiById(this.id).subscribe({
        next: (res) => {
          this.onDeleteInvoice = res;
          console.log(this.onDeleteInvoice.invoiceLines);
          this.onDeleteInvoiceLines = this.onDeleteInvoice.invoiceLines ?? [];
          console.log(this.onDeleteInvoiceLines);
        },
      });
    }
  }

  deleteInvoice() {
    this.mstrService.deleteInvoiceFromApi(this.id).subscribe({
      next: (res) => {
        console.log('Invoice deleted successfully');
        this.route.navigateByUrl('/user/invoices');
      },
      error: (err) => {
        console.error('Error deleting invoice:', err);
      },
    });
  }

  toDateInputValue = (dbDate: string) => {
    const d = new Date(dbDate.replace(' ', 'T'));
    return d.toISOString().split('T')[0];
  };
}
