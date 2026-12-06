import { Component ,OnInit,ChangeDetectorRef} from '@angular/core';
import { Store } from '../services/store';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit{
   products: any[] = [];

  constructor(public storeService: Store, private changeDetector: ChangeDetectorRef) {}

 ngOnInit() {
  this.storeService.getProducts().subscribe({
    next: (data: any) => {
      console.log('API Response:', data);

      this.products = data.products.filter((product: any) => this.storeService.electronicsCategories.includes(product.category));
      this.changeDetector.markForCheck();

      console.log('Products Array:', this.products);
      console.log('Products Count:', this.products.length);
    },
    error: (error) => {
      console.log('API Error:', error);
    }
  });
}

// Update product price using PUT
updateProduct(product: any) {
  const updatedProduct = {...product,price: product.price + 10};
  this.storeService.updateProduct(product.id, updatedProduct).subscribe((data: any) => {
      product.price = data.price;
      this.changeDetector.markForCheck();
      console.log('Updated Product:', data);
    });
}

// Update only price using PATCH
updateProductPrice(product: any) { this.storeService.updateProductPart(product.id, {price: product.price + 5}).subscribe((data: any) => {
    product.price = data.price;
    this.changeDetector.markForCheck();
    console.log('Updated Price:', data);
  });
}

// Delete product
deleteProduct(id: number) {this.storeService.deleteProduct(id).subscribe((data: any) => {
      this.products = this.products.filter(product => product.id !== id);
      this.changeDetector.markForCheck();
      console.log('Deleted Product:', data);
    });
}
}
