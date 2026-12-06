import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Store } from '../services/store';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit{
   categories: any[] = [];
   products: any[] = [];
   selectedCategory = '';

  constructor(public storeService: Store, private changeDetector: ChangeDetectorRef) {}

  ngOnInit() {
    this.storeService.getCategories().subscribe((data: any) => {
      this.categories = data.filter((category: string) => this.storeService.electronicsCategories.includes(category));
      this.changeDetector.markForCheck();
    });
  }
   showProducts(category: string) {
    this.selectedCategory = category;
    this.products = [];
    this.storeService.getProductsByCategory(category).subscribe((data: any) => {
      if (this.selectedCategory === category) {
        this.products = data.products;
        this.changeDetector.markForCheck();
      }
    });
  }
}
