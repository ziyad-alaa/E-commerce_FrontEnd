import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from '../../Services/Product.service';
import { Productmodel } from '../../Models/Product.model';
import { PaginationParameters } from '../../../../Shared/Models/PaginationParameters.model';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
     let paginationParams : PaginationParameters = { pageNumber: 1, pageSize: 10 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch products', () => {
    const mockProducts: Productmodel[] = [{ productId: 1, productName: 'Laptop', price: 200 , productDescription: 'A powerful laptop', imageUrl: 'laptop.jpg', categoryId: 1, categoryName: 'Electronics'  ,discountRate:10, stock: 5}];
    service.getProducts(paginationParams).subscribe((products) => {
      expect(products.items.length).toBe(1);
      expect(products.items[0].productName).toBe('Laptop');
    });

    const req = httpMock.expectOne('/api/products');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });
});