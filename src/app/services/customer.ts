import { Injectable } from '@angular/core';

export interface Customer {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private storageKey = 'customers';

  constructor() { }

  getCustomers(): Customer[] {
    const customers = localStorage.getItem(this.storageKey);
    return customers ? JSON.parse(customers) : [];
  }

  getCustomer(id: number): Customer | null {
    const customers = this.getCustomers();
    return customers.find(customer => customer.id === id) || null;
  }

  saveCustomer(customer: Customer): void {
    const customers = this.getCustomers();
    
    if (customer.id) {
      // Actualizar cliente existente
      const index = customers.findIndex(c => c.id === customer.id);
      if (index !== -1) {
        customers[index] = customer;
      }
    } else {
      // Crear nuevo cliente
      customer.id = Date.now();
      customers.push(customer);
    }
    
    localStorage.setItem(this.storageKey, JSON.stringify(customers));
  }

  deleteCustomer(id: number): void {
    const customers = this.getCustomers().filter(customer => customer.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(customers));
  }
}