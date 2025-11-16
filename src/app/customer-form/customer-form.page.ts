import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButtons, 
  IonButton, 
  IonBackButton 
} from '@ionic/angular/standalone';
import { CustomerService, Customer } from '../services/customer';

@Component({
  selector: 'app-customer-form',
  templateUrl: './customer-form.page.html',
  styleUrls: ['./customer-form.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonButtons, 
    IonButton, 
    IonBackButton
  ]
})
export class CustomerFormPage implements OnInit {
  customer: Customer = {
    id: 0,
    name: '',
    address: '',
    phone: '',
    email: '',
    imageUrl: ''
  };

  isEdit = false;
  isView = false;

  constructor(
    private customerService: CustomerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const customerId = this.route.snapshot.paramMap.get('id');
    const mode = this.route.snapshot.paramMap.get('mode');
    
    if (customerId && mode === 'view') {
      this.isView = true;
      this.loadCustomer(parseInt(customerId));
    } else if (customerId) {
      this.isEdit = true;
      this.loadCustomer(parseInt(customerId));
    }
  }

  loadCustomer(id: number) {
    const existingCustomer = this.customerService.getCustomer(id);
    if (existingCustomer) {
      this.customer = { ...existingCustomer };
    }
  }

  saveCustomer() {
    this.customerService.saveCustomer(this.customer);
    this.router.navigate(['/customers']);
  }

  editCustomer() {
    this.router.navigate(['/customer-form', this.customer.id]);
  }
}