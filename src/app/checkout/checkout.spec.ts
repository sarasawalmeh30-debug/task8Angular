import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppModule } from '../app-module';
import { Store } from '../services/store';

describe('Checkout', () => {
  it('keeps the cart on failure and confirms the order on retry', async () => {
    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const store = TestBed.inject(Store);
    const router = await RouterTestingHarness.create('/categories');
    const api = 'https://dummyjson.com';

    http.expectOne(api + '/products/category-list').flush(['laptops', 'furniture']);
    router.detectChanges();
    expect(router.routeNativeElement?.textContent).toContain('Laptops');
    expect(router.routeNativeElement?.textContent).not.toContain('Furniture');
    router.routeNativeElement?.querySelector('button')?.click();

    const laptop = {id: 78, title: 'Laptop', price: 100, discountPercentage: 10, category: 'laptops'};
    http.expectOne(api + '/products/category/laptops?limit=0').flush({products: [laptop]});
    router.detectChanges();
    expect(router.routeNativeElement?.textContent).toContain(laptop.title);

    await router.navigateByUrl('/product-details/78');
    http.expectOne(api + '/products/78').flush(laptop);
    router.detectChanges();
    const addButton = router.routeNativeElement?.querySelector('button');
    addButton?.click();
    addButton?.click();

    await router.navigateByUrl('/cart');
    expect(router.routeNativeElement?.textContent).toContain('Quantity: 2');
    expect(router.routeNativeElement?.textContent).toContain('Grand Total: 180.00');

    await router.navigateByUrl('/checkout');
    const checkout = router.routeNativeElement!;
    const customer = {customerName: 'Test Buyer', email: 'buyer@example.com', phone: '5550100', address: 'Sample Address'};
    for (const [id, value] of Object.entries(customer)) {
      const field = checkout.querySelector<HTMLInputElement>('#' + id)!;
      field.value = value;
      field.dispatchEvent(new Event('input'));
    }
    router.detectChanges();
    const submit = checkout.querySelector<HTMLButtonElement>('button[type="submit"]')!;

    submit.click();
    const request = http.expectOne(api + '/carts/add');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({userId: 1, products: [{id: 78, quantity: 2}]});
    request.flush(null, {status: 500, statusText: 'Server Error'});
    router.detectChanges();
    expect(checkout.textContent).toContain('Please try again');
    expect(store.cart.length).toBe(1);

    submit.click();
    http.expectOne(api + '/carts/add').flush({id: 209});
    await router.fixture.whenStable();

    expect(router.routeNativeElement?.textContent).toContain('Order ID: 209');
    expect(router.routeNativeElement?.textContent).toContain('Test Buyer');
    expect(router.routeNativeElement?.textContent).toContain('Sample Address');
    expect(router.routeNativeElement?.textContent).toContain('Laptop × 2');
    expect(router.routeNativeElement?.textContent).toContain('Total Amount: 180.00');
    expect(store.cart.length).toBe(0);
    http.verify();
  });
});
