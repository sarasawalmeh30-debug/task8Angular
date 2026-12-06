import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';
import { Store } from '../services/store';
import { Products } from './products';

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [Products],
      providers: [{provide: Store, useValue: {electronicsCategories: ['laptops'], getProducts: () => of({products: [
        {id: 1, title: 'Laptop', category: 'laptops', price: 100},
        {id: 2, title: 'Chair', category: 'furniture', price: 50}
      ]})}}],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component.products.length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Laptop');
    expect(fixture.nativeElement.textContent).not.toContain('Chair');
  });
});
