import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { CustomerType, InvoiceType, InvoiceLinesType } from '../../types/types';
import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule,
  FormArray,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-updateinvoice',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './updateinvoice.component.html',
  styles: ``,
})
export class UpdateinvoiceComponent implements OnInit {
  mstrService = inject(MasterService);
  id!: number;
  customers!: Array<CustomerType>;
  onEditInvoice!: InvoiceType;
  onEditInvoiceLines!: Array<InvoiceLinesType>;
  updateInvoiceInfo!: FormGroup;

  // preserve the original time part of the DB date
  private originalTimePart: string = '00:00:00.000Z';

  constructor(
    private activeroute: ActivatedRoute,
    private builder: FormBuilder,
    private route: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.activeroute.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      console.log('Editing invoice with id:', this.id);

      this.mstrService.getInvoicesFromApiById(this.id).subscribe({
        next: (res) => {
          this.onEditInvoice = res;
          this.onEditInvoiceLines = this.onEditInvoice.invoiceLines ?? [];
          console.log('Invoice data:', this.onEditInvoice);

          if (!this.updateInvoiceInfo) {
            this.updateInvoiceInfo = this.builder.group({
              invoiceDate: [
                this.toDateInputValue(this.onEditInvoice.invoiceDate),
                Validators.required,
              ],
              deliveryAddress: [
                this.onEditInvoice.deliveryAddress,
                Validators.required,
              ],
              tax: [
                this.onEditInvoice.tax,
                [Validators.required, Validators.min(0)],
              ],
              customerId: [this.onEditInvoice.customerId, Validators.required],
              invoiceLines: this.builder.array(
                this.onEditInvoiceLines.map((line) =>
                  this.generateInvoiceLine(line)
                )
              ),
            });
          }
        },
        error: (err) => console.error(err),
      });

      this.loadCustomers();
    }
  }

  /**
   * Extract YYYY-MM-DD string for the input, and store the time part
   */
  toDateInputValue = (dbDate: string) => {
    if (!dbDate) return '';
    const s = dbDate.trim().replace(' ', 'T');

    // store the time part
    const timeMatch = s.match(/T(.+)$/);
    this.originalTimePart = timeMatch
      ? timeMatch[1].endsWith('Z')
        ? timeMatch[1]
        : `${timeMatch[1]}Z`
      : '00:00:00.000Z';

    // return only the date part
    const dateMatch = s.match(/^(\d{4}-\d{2}-\d{2})/);
    return dateMatch ? dateMatch[1] : '';
  };

  get invoiceLines(): FormArray {
    return this.updateInvoiceInfo.get('invoiceLines') as FormArray;
  }

  generateInvoiceLine(line?: InvoiceLinesType): FormGroup {
    return this.builder.group({
      itemName: this.builder.control(line?.itemName || '', Validators.required),
      quantity: this.builder.control(line?.quantity || 1, Validators.required),
      price: this.builder.control(line?.price || 0, Validators.required),
    });
  }

  loadCustomers() {
    this.mstrService.getCustomersFromApi().subscribe({
      next: (res: Array<CustomerType>) => {
        this.customers = res;
      },
      error: (err) => console.error(err),
    });
  }

  addNewItem() {
    this.invoiceLines.push(this.generateInvoiceLine());
    console.log(this.updateInvoiceInfo.value);
  }

  removeItem(index: number) {
    this.invoiceLines.removeAt(index);
  }

  isInteger(value: any): boolean {
    return Number.isInteger(Number(value));
  }

  saveInvoice() {
    if (this.updateInvoiceInfo.valid) {
      const raw = this.updateInvoiceInfo.value;

      const datePart: string = raw.invoiceDate;
      const fullIso = `${datePart}T${this.originalTimePart || '00:00:00.000Z'}`;

      var newTax = raw.tax;
      if (this.isInteger(raw.tax)) {
        newTax = newTax / 100;
      }

      const updatedInvoice = {
        ...raw,
        invoiceDate: fullIso,
        tax: newTax,
      };

      console.log('Saving invoice:', updatedInvoice);

      this.mstrService.updateInvoiceInApi(this.id, updatedInvoice).subscribe({
        next: (res) => {
          console.log(res);
          this.route.navigateByUrl('/user/invoices');
        },
        error: (err) => console.error('Error updating invoice:', err),
      });
    }
  }
}
