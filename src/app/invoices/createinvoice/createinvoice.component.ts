import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
  FormArray,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { CustomerType } from '../../types/types';

@Component({
  selector: 'app-createinvoice',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './createinvoice.component.html',
  styles: `
    .bg-primary {
      background-color: #0d6efd !important;
    }
    .text-white {
      color: white !important;
    }
    .table-secondary {
      background-color: #6c757d !important;
    }
  `,
})
export class CreateinvoiceComponent implements OnInit {
  invoiceForm!: FormGroup;
  mstrService = inject(MasterService);
  customers!: Array<CustomerType>;

  constructor(private builder: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.invoiceForm = this.builder.group({
      invoiceDate: this.builder.control('', [Validators.required]),
      deliveryAddress: this.builder.control('', [Validators.required]),
      tax: this.builder.control(1, [Validators.required]),
      customerId: this.builder.control(1, [Validators.required]),
      invoiceLines: this.builder.array([this.generateInvoiceLine()]),
    });

    this.invoiceForm.get('customerId')?.valueChanges.subscribe((customerId) => {
      const selected = this.customers.find((c) => c.id === +customerId);
      if (selected) {
        this.invoiceForm.get('deliveryAddress')?.setValue(selected.address);
      } else {
        this.invoiceForm.get('deliveryAddress')?.setValue('');
      }
    });
  }

  get invoiceLines(): FormArray {
    return this.invoiceForm.get('invoiceLines') as FormArray;
  }

  generateInvoiceLine(): FormGroup {
    return this.builder.group({
      itemName: this.builder.control('', Validators.required),
      quantity: this.builder.control(1, Validators.required),
      price: this.builder.control(0, Validators.required),
    });
  }

  addNewItem() {
    this.invoiceLines.push(this.generateInvoiceLine());
  }

  removeItem(index: number) {
    this.invoiceLines.removeAt(index);
  }

  loadCustomers() {
    this.mstrService.getCustomersFromApi().subscribe({
      next: (res: Array<CustomerType>) => {
        this.customers = res;
      },
      error: (err) => console.error(err),
    });
  }

  saveInvoice() {
    if (this.invoiceForm.valid) {
      const rawTax = this.invoiceForm.get('tax')?.value;
      const taxValue = rawTax / 100;

      const payload = {
        ...this.invoiceForm.value,
        tax: taxValue,
      };

      this.mstrService.postNewInvoicesToApi(payload).subscribe({
        next: (res) => {
          console.log('Invoice created successfully:', res);
          this.router.navigateByUrl('/user/invoices');
        },
        error: (err) => {
          console.error('Error creating invoice:', err);
        },
      });
    }
  }
}
