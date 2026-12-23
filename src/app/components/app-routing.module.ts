import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./home-dashboard/home-dashboard.component";
import { UsersDashboardComponent } from "./users-dashboard/users-dashboard.component";
import { ProductsDashboardComponent } from "./products-dashboard/products-dashboard.component";
import { FairsComponent } from "./fairs/fairs.component";
import { NgModule } from "@angular/core";

const routes : Routes=[
    {
        path : 'home',
        component: HomeDashboardComponent
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'users',
        component: UsersDashboardComponent
    },
    {
        path: 'products',
        component: ProductsDashboardComponent 
    },
    {
        path: 'fairs',
        component: FairsComponent
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports : [RouterModule]
})

export class AppRoutingModule{}