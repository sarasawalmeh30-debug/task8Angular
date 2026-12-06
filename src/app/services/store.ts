import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class Store {
 private apiUrl = 'https://dummyjson.com/products';
 electronicsCategories = ['laptops', 'smartphones', 'tablets', 'mobile-accessories'];

  constructor(private http: HttpClient) {}

getProducts() {
  return this.http.get(`${this.apiUrl}?limit=0`);
}
getProductsByCategory(category: string) {
  return this.http.get(`${this.apiUrl}/category/${category}?limit=0`);
}
getCategories() {
  return this.http.get('https://dummyjson.com/products/category-list');
}
getProductById(id: number) {
  return this.http.get(`${this.apiUrl}/${id}`);
}
cart: any[] = [];
order: any = null;
placingOrder = false;

addToCart(product: any) {
  if (this.placingOrder) return;

  const cartProduct = this.cart.find(item => item.id === product.id);
  if (cartProduct) {
    cartProduct.quantity++;
  } else {
    const price = product.price - (product.price * (product.discountPercentage || 0) / 100);
    this.cart.push({...product, price: Math.round(price * 100) / 100, quantity: 1});
  }
}

getTotal() {
  let total = 0;
  for (let product of this.cart) {
    total += product.price * product.quantity;
  }
  return Math.round(total * 100) / 100;
}

placeOrder() {
  const products = this.cart.map(product => ({id: product.id, quantity: product.quantity}));
  return this.http.post('https://dummyjson.com/carts/add', {userId: 1, products});
}
// Update product
updateProduct(id: number, product: any) {
  return this.http.put(`${this.apiUrl}/${id}`, product);
}

// Update part of product
updateProductPart(id: number, data: any) {
  return this.http.patch(`${this.apiUrl}/${id}`, data);
}

// Delete product
deleteProduct(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}

