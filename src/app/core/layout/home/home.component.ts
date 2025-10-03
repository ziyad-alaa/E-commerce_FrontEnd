import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HomeService } from '../../services/home.service'; // Adjust the path if needed
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ProductService } from '../../../Features/Customer/Services/Product.service';
import { PaginationParameters } from '../../../Shared/Models/PaginationParameters.model';

@Component({
  selector: 'app-home',
  standalone:false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {


  products: any[] = [];
  paginationParams : PaginationParameters = {
    pageNumber: 1,
    pageSize: 4
  }

  constructor(
    private ProductService: ProductService,
    private router: Router,
     private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.loadProducts();
   
  }

  loadProducts(): void {
  
    this.ProductService.getProducts(this.paginationParams).subscribe({
      next: (data) => {
        this.products = data.items;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });
  }



  viewHospitalsForSpecialty(specialtyId: number): void {

    this.router.navigate(['/hospitals', specialtyId]);
  }

 viewProduct(productId: number): void 
 {
    this.router.navigate(['/product', productId]);
 }
    
  

   
   
}
