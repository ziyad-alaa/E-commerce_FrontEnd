import { Component, Input } from '@angular/core';
import { Productmodel } from '../../Models/Product.model';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {
  @Input() product!: Productmodel;

  quantity: number = 0;

  increaseQuantity() {
    if ( this.product.stock !== 0 ) {
    this.quantity++;
    this.product.stock--;
  }
  }

  decreaseQuantity() {
    if (this.quantity > 0) {
      this.quantity--;
      this.product.stock++;
    }
  }

  // addToCart(product: Productmodel) {
  //   console.log('Added to cart:', product, 'Qty:', this.quantity);
  //   // لاحقاً: استدعاء CartService لاضافة المنتج مع الكمية
  // }
  
  onQuantityChange(event: any): void {
    const value = parseInt(event.target.value, 10);
    if (value >= 1 && this.product && value <= this.product.stock) {
      this.quantity = value;
    }
  }

  addToCart(): void {
    if (this.product && this.quantity > 0) {
      // Implement add to cart logic
      console.log(`Adding ${this.quantity} of product ${this.product.productId} to cart`);
      // this.cartService.addToCart(this.product, this.quantity);
    }
  }

  buyNow(): void {
    if (this.product && this.quantity > 0) {
      // Implement buy now logic
      console.log(`Buying ${this.quantity} of product ${this.product.productId}`);
      // Redirect to checkout or call checkout service
      // this.router.navigate(['/checkout'], { queryParams: { productId: this.product.productId, quantity: this.quantity } });
    }
  }

  // goBack(): void {
  //   this.router.navigate(['/products']);
  // }

  // Utility methods
  getDiscountedPrice(): number {
    if (!this.product) return 0;
    return this.product.price * (1 - this.product.discountRate / 100);
  }

  getSavings(): number {
    if (!this.product) return 0;
    return this.product.price - this.getDiscountedPrice();
  }

  getTotalPrice(): number {
    return this.getDiscountedPrice() * this.quantity;
  }

  isInStock(): boolean {
    return this.product ? this.product.stock > 0 : false;
  }

  isQuantityValid(): boolean {
    return this.product ? this.quantity >= 1 && this.quantity <= this.product.stock : false;
  }
}
