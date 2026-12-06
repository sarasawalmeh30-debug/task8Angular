import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
@NgModule({
    declarations: [
    App,
    Products,
    Categories,
    ProductDetails,
    SpecialOffers,
    ShoppingCart,
    Checkout,
    OrderConfirmation,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(),provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
