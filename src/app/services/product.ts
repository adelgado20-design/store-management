import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  quantity: number;
  costPrice: number;
  salePrice: number;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private storageKey = 'products';

  constructor() { }

  getProducts(): Product[] {
    const products = localStorage.getItem(this.storageKey);
    return products ? JSON.parse(products) : [];
  }

  getProduct(id: number): Product | null {
    const products = this.getProducts();
    return products.find(product => product.id === id) || null;
  }

  saveProduct(product: Product): void {
    const products = this.getProducts();
    
    if (product.id) {
      // Actualizar producto existente
      const index = products.findIndex(p => p.id === product.id);
      if (index !== -1) {
        products[index] = product;
      }
    } else {
      // Crear nuevo producto
      product.id = Date.now();
      products.push(product);
    }
    
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }

  deleteProduct(id: number): void {
    const products = this.getProducts().filter(product => product.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }
}