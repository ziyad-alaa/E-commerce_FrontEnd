import { Component, OnInit} from '@angular/core';
import { PaginationParameters } from '../../../../Shared/Models/PaginationParameters.model';
import { ProductService } from '../../Services/Product.service';
import { CategoryService } from '../../Services/Category.service';
import { Category } from '../../Models/Category.model';

@Component({
  selector: 'app-customer-sidebar',
  standalone:false,
  templateUrl: './customer-sidebar.html',
  styleUrl: './customer-sidebar.css'
})
export class CustomerSidebar implements OnInit{

   categories :Category[]=[];
  

  minPrice?: number;
  maxPrice?: number;
  searchTerm: string = '';
  selectedCategoryId?: number | null = null;
  paginationParams: PaginationParameters = { pageNumber: 1, pageSize:9 ,CategoryId:this.selectedCategoryId};
  

  constructor(private CategoryService:CategoryService) {}
  ngOnInit(): void {
    this.loadCategories();
  
  }
  loadCategories() {
    this.CategoryService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Error fetching categories:', err);
      }
    });
  }


  
  applyPagination() {
    this.paginationParams = {
      pageNumber: 1,
      pageSize: 9,
      CategoryId: this.selectedCategoryId,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      searchTerm: this.searchTerm
    };

   
  }

  onCategorySelect(categoryId: number | null) {
    this.selectedCategoryId = categoryId;
   this.applyPagination();
  }

  applyPriceFilter() {
   this.applyPagination();
  }

  applySearch() {

   this.applyPagination();
  }
}
