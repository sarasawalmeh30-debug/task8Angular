import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';
import { Store } from '../services/store';
import { SpecialOffers } from './special-offers';

describe('SpecialOffers', () => {
  let component: SpecialOffers;
  let fixture: ComponentFixture<SpecialOffers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [SpecialOffers],
      providers: [{provide: Store, useValue: {electronicsCategories: ['laptops'], getProducts: () => of({products: [
        {id: 1, title: 'Laptop', category: 'laptops', price: 100, discountPercentage: 10},
        {id: 2, title: 'Chair', category: 'furniture', price: 50, discountPercentage: 20},
        {id: 3, title: 'Other Laptop', category: 'laptops', price: 100, discountPercentage: 0}
      ]})}}],
    }).compileComponents();

    fixture = TestBed.createComponent(SpecialOffers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component.products.length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Discounted Price:90.00');
  });
});
