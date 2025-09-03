import { inject, Injectable } from '@angular/core';
import {
  CustomerType,
  InvoiceType,
  newCustomerType,
  NewInvoiceType,
} from '../types/types';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MasterService {
  http = inject(HttpClient);

  // Customer Routers
  getCustomersFromApi() {
    const url = 'http://localhost:5223/api/Customer';
    return this.http.get<Array<CustomerType>>(url);
  }

  postNewCustomerToApi(newCustomer: newCustomerType) {
    const url = 'http://localhost:5223/api/Customer';
    return this.http.post<newCustomerType>(url, newCustomer);
  }

  getCustomerFromApiById(id: number) {
    const url = `http://localhost:5223/api/Customer/${id}`;
    return this.http.get<CustomerType>(url);
  }

  updateCustomerInApi(id: number, updatedCustomerInfo: newCustomerType) {
    const url = `http://localhost:5223/api/Customer/${id}`;
    return this.http.put<CustomerType>(url, updatedCustomerInfo);
  }

  deleteCustomerFromApi(id: number) {
    const url = `http://localhost:5223/api/Customer/${id}`;
    return this.http.delete<void>(url);
  }

  // Invoice Routers
  getInvoicesFromApi() {
    const url = 'http://localhost:5223/api/Invoice';
    return this.http.get<Array<InvoiceType>>(url);
  }

  getInvoicesFromApiById(id: number) {
    const url = `http://localhost:5223/api/Invoice/${id}`;
    return this.http.get<InvoiceType>(url);
  }

  postNewInvoicesToApi(newInvoice: NewInvoiceType) {
    const url = 'http://localhost:5223/api/Invoice';
    return this.http.post(url, newInvoice);
  }

  updateInvoiceInApi(id: number, updateInvoiceInfo: NewInvoiceType) {
    const url = `http://localhost:5223/api/Invoice/${id}`;
    return this.http.put(url, updateInvoiceInfo);
  }

  deleteInvoiceFromApi(id: number) {
    const url = `http://localhost:5223/api/Invoice/${id}`;
    return this.http.delete<void>(url);
  }
}
