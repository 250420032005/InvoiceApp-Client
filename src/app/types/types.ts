// types/customer.type.ts
export type CustomerType = {
  id: number;
  title: string;
  address: string;
  email: string;
  taxNumber: string;
  recordDate: string;
  createdByFullName: string;
};

export type newCustomerType = {
  title: string;
  address: string;
  email: string;
};

// types/user.type.ts
export type userLoginType = {
  userNameOrEmail: string;
  password: string;
};

export type userRegistrationType = {
  fullName: string;
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

// types/invoice.type.ts
export type InvoiceType = {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  totalAmount: number;
  deliveryAddress: string;
  tax: number;
  netTotal: number;
  customerId: number;
  customerName: string;
  recordDate: string;
  createdByFullName: string;
  invoiceLines?: Array<InvoiceLinesType>;
};

export type InvoiceLinesType = {
  id: number;
  itemName: string;
  quantity: number;
  price: number;
  recordDate: string;
  createdByFullName: string;
};

export type NewInvoiceType = {
  invoiceDate: string;
  deliveryAddress: string;
  tax: number;
  customerId: number;
  invoiceLines: Array<newInvoiceLinesType>;
};

export type newInvoiceLinesType = {
  itemName: string;
  quantity: number;
  price: number;
};
