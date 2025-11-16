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
import { addOutline, pencilOutline, trashOutline, add } from 'ionicons/icons'; // AÑADIR 'add'
import { ProductService, Product } from '../services/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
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
export class ProductsPage implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) {
    addIcons({ addOutline, pencilOutline, trashOutline, add }); // AÑADIR 'add'
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.products = this.productService.getProducts();
  }

  addProduct() {
    this.router.navigate(['/product-form']);
  }

  editProduct(product: Product) {
    this.router.navigate(['/product-form', product.id]);
  }

  viewProduct(product: Product) {
    this.router.navigate(['/product-form', product.id, 'view']);
  }

  deleteProduct(product: Product) {
    if (confirm(`¿Estás seguro de eliminar ${product.name}?`)) {
      this.productService.deleteProduct(product.id);
      this.loadProducts();
    }
  }
}