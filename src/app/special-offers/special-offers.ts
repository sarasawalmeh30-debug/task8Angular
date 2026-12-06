import { Component,OnInit,ChangeDetectorRef } from '@angular/core';
import { Store } from '../services/store';
@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit{
  products: any[] = [];

  constructor(public storeService: Store, private changeDetector: ChangeDetectorRef) {}

  ngOnInit() {
    this.storeService.getProducts().subscribe((data: any) => {
      this.products = data.products.filter((product: any) => product.discountPercentage > 0 && this.storeService.electronicsCategories.includes(product.category));
      this.changeDetector.markForCheck();
    });
  }
}
