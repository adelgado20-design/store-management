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
  IonTextarea,
  IonButtons, 
  IonButton, 
  IonBackButton 
} from '@ionic/angular/standalone';
import { ProductService, Product } from '../services/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.page.html',
  styleUrls: ['./product-form.page.scss'],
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
    IonTextarea,
    IonButtons, 
    IonButton, 
    IonBackButton
  ]
})
export class ProductFormPage implements OnInit {
  product: Product = {
    id: 0,
    name: '',
    description: '',
    quantity: 0,
    costPrice: 0,
    salePrice: 0,
    imageUrl: ''
  };

  isEdit = false;
  isView = false;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    const mode = this.route.snapshot.paramMap.get('mode');
    
    if (productId && mode === 'view') {
      this.isView = true;
      this.loadProduct(parseInt(productId));
    } else if (productId) {
      this.isEdit = true;
      this.loadProduct(parseInt(productId));
    }
  }

  loadProduct(id: number) {
    const existingProduct = this.productService.getProduct(id);
    if (existingProduct) {
      this.product = { ...existingProduct };
    }
  }

  saveProduct() {
    this.productService.saveProduct(this.product);
    this.router.navigate(['/products']);
  }

  editProduct() {
    this.router.navigate(['/product-form', this.product.id]);
  }
}