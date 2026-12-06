import { Component ,OnInit,ChangeDetectorRef} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '../services/store';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  product: any=null;

  constructor(
    private route: ActivatedRoute,
    public storeService: Store,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.storeService.getProductById(id).subscribe((data: any) => {
      this.product = data;
      this.changeDetector.markForCheck();
    });
  }}
