import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from './Components/product-list/product-list';
import { Product } from './Components/product/product';
import { RouterModule } from '@angular/router';
import { CustomeRoutingModule } from './Custome-routing.module';
import { CustomerSidebar } from './Components/customer-sidebar/customer-sidebar';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../../Shared/shared.module';
import { ProductDetails } from './Components/product-details/product-details';
@NgModule({
  declarations: [
    ProductList,
    Product,
    CustomerSidebar,
    ProductDetails
    

  ],
  imports: [    
    CommonModule,
    RouterModule,
    CustomeRoutingModule,
    FormsModule,
    SharedModule
    ],
    exports: [
        ProductList,
        Product,
        CustomerSidebar

    ]
})
export class CustomerModule { }
