import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '../services/store';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  customerName = '';
  email = '';
  phone = '';
  address = '';
  errorMessage = '';

  constructor(public storeService: Store, private router: Router, private changeDetector: ChangeDetectorRef) {}

  placeOrder() {
    if (this.storeService.placingOrder || this.storeService.cart.length === 0) return;

    const customer = {
      name: this.customerName.trim(),
      email: this.email.trim(),
      phone: this.phone.trim(),
      address: this.address.trim()
    };

    if (!customer.name || !customer.email || !customer.phone || !customer.address) {
      this.errorMessage = 'Please complete all customer details.';
      return;
    }

    const products = this.storeService.cart.slice();
    const total = this.storeService.getTotal();
    this.errorMessage = '';
    this.storeService.placingOrder = true;

    this.storeService.placeOrder().subscribe({
      next: (data: any) => {
        this.storeService.order = {id: data.id, customer, products, total};
        this.storeService.cart = [];
        this.storeService.placingOrder = false;
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.storeService.placingOrder = false;
        this.errorMessage = 'The order could not be submitted. Please try again.';
        this.changeDetector.markForCheck();
      }
    });
  }
}
