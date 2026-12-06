import { Component } from '@angular/core';
import { Store } from '../services/store';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  styleUrl: './order-confirmation.css',
  templateUrl: './order-confirmation.html',
})
export class OrderConfirmation {
  constructor(public storeService: Store) {}
}
