import {  Component, ElementRef, Input,  ViewChild } from '@angular/core';
import { Productmodel } from '../../Models/Product.model';
import { ProductService } from '../../Services/Product.service';
import { PaginationParameters } from '../../../../Shared/Models/PaginationParameters.model';
import { LoadingService } from '../../../../Shared/services/loading.service';

@Component({
  selector: 'app-product-list',
  standalone:false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList   {
    @ViewChild('anchor', { static: false }) anchor!: ElementRef;
    private _paginationParams! :PaginationParameters ;
    totalCount :number=0;
    totalPages :number=0;
    isLastPage :boolean=false;
    isFirstPage :boolean=false;
    products : Productmodel[]=[];
    errorMessage :string='some error occured';
    isError :boolean=false;
    size: 'sm' | 'md' | 'lg' = 'md';
  constructor(private productService:ProductService,
    private loadingService:LoadingService,
    ) 
    { }


@Input() set paginationParams(value: PaginationParameters) {
  this._paginationParams = value;
  if (this._paginationParams) {
    this.products = [];
    this.loadProducts(); 
  }
}

get paginationParams(): PaginationParameters {
  return this._paginationParams;
}
  loadProducts()
  {
   
     this.loadingService.show();
     this.productService.getProducts(this.paginationParams).subscribe({
      next: (data) => {
       this.products.push(...data.items); 
       this.paginationParams.pageNumber = data.pageNumber;
        this.paginationParams.pageSize = data.pageSize;
        this.totalCount = data.totalCount;
        this.totalPages = data.totalPages;
        this.isFirstPage = !data.hasPreviousPage;
        this.isLastPage = !data.hasNextPage;
        this.startanchorObservation();
    this.errorMessage="error occured while fetching products";  
    this.isError=true   

      },
      error: (err) => {
    this.errorMessage=err.errorMessage;     
   }
   });
     this.loadingService.hide();
  }

  startanchorObservation() {
    const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !this.isLastPage) {
    this.paginationParams.pageNumber++;
    this.loadProducts();
  }
    });

    observer.observe(this.anchor.nativeElement);
  }
}
