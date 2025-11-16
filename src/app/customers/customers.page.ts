import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonAvatar, 
  IonNote,
  IonButtons, 
  IonButton, 
  IonIcon, 
  IonItemSliding, 
  IonItemOptions, 
  IonItemOption, 
  IonFab, 
  IonFabButton,
  IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, pencilOutline, trashOutline, add } from 'ionicons/icons';
import { CustomerService, Customer } from '../services/customer';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.page.html',
  styleUrls: ['./customers.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonAvatar, 
    IonNote,
    IonButtons, 
    IonButton, 
    IonIcon, 
    IonItemSliding, 
    IonItemOptions, 
    IonItemOption, 
    IonFab, 
    IonFabButton,
    IonBackButton
  ]
})
export class CustomersPage implements OnInit {
  customers: Customer[] = [];

  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {
    addIcons({ addOutline, pencilOutline, trashOutline, add });
  }

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customers = this.customerService.getCustomers();
  }

  addCustomer() {
    this.router.navigate(['/customer-form']);
  }

  editCustomer(customer: Customer) {
    this.router.navigate(['/customer-form', customer.id]);
  }

  viewCustomer(customer: Customer) {
    this.router.navigate(['/customer-form', customer.id, 'view']);
  }

  deleteCustomer(customer: Customer) {
    if (confirm(`¿Estás seguro de eliminar ${customer.name}?`)) {
      this.customerService.deleteCustomer(customer.id);
      this.loadCustomers();
    }
  }
}