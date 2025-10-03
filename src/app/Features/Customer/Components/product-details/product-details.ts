import { Component } from '@angular/core';
import { Productmodel } from '../../Models/Product.model';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../Services/Product.service';

@Component({
  selector: 'app-product-details',
  standalone:false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
 product: Productmodel | null = null;
  quantity: number = 1;
  isLoading: boolean = true;
  hasError: boolean = false;
  errorMessage: string = '';
  
  private routeSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.params.subscribe(params => {
      const productId = +params['id'];
      if (productId) {
        this.loadProduct(productId);
      } else {
        this.handleError('Invalid product ID');
      }
    });
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
  }

  private loadProduct(productId: number): void {
    this.isLoading = true;
    this.hasError = false;
    this.productService.getProductById(productId).subscribe({
      next: (product) => {
        this.product = product;
        this.isLoading = false;
      },
      error: (error) => {
        this.handleError(error.message || 'Failed to load product');
      }
    });
  }

  private handleError(message: string): void {
    this.hasError = true;
    this.errorMessage = message;
    this.isLoading = false;
  }

  

  // Component methods
  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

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

  goBack(): void {
    this.router.navigate(['/products']);
  }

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
