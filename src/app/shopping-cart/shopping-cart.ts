import { Component } from '@angular/core';
import { Store } from '../services/store';
@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {
  constructor(public storeService: Store) {}
}
