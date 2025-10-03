import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { NotFoundComponent } from './shared/components/not-found/not-found.component';
//import { LockComponent } from './shared/components/lock/lock.component';
import { UnauthComponent } from './Shared/components/unauth/unauth.component';


export const routes: Routes = [


  // {
  //   path: 'super-admin',
  //   loadChildren: () => import('./features/super-admin/super-admin.module').then(m => m.SuperAdminModule)
  // },



  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },


  {
    path: '',
    loadChildren: () => import('./Features/Customer/Customer.module').then(m => m.CustomerModule),
    
  },
  


 
  
//  {
//     path: '',
//     loadChildren: () => import('./features/patient/patient.module').then(m => m.PatientModule)
//   },


//  {path:'lock' ,component:LockComponent,data: { hideNavFooter: true }},
   {path:'unauth' ,component:UnauthComponent,data: { hideNavFooter: true }},



// {
//   path: '**',
//   component: NotFoundComponent,
//   data: { hideNavFooter: true }
// }



];


@NgModule({
  imports: [RouterModule.forRoot(routes, {
    anchorScrolling: 'enabled',
    scrollPositionRestoration: 'enabled',
    scrollOffset: [0, 70] // Optional: Adjusts for a fixed navbar height (e.g., 70px)
  })],
  exports: [RouterModule]
})
export class AppRoutingModule  { }
