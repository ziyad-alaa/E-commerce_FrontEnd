import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerSidebar } from './Components/customer-sidebar/customer-sidebar';
import { HomeComponent } from '../../core/layout/home/home.component';
import { FaqComponent } from '../../core/layout/faq/faq.component';
import { ProductDetails } from './Components/product-details/product-details';
const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        },
        { path: 'products', 
          component: CustomerSidebar 
          
        },
        {path:'product/:id', component:ProductDetails},
        {path:'faq', component:FaqComponent},
        
    
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomeRoutingModule { }