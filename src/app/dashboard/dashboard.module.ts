import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";


import { DashboardComponent } from "./dashboard.component";
import { StatsCardComponent } from "./stats-card/stats-card.component";

const routes: Routes = [{ path: "", component: DashboardComponent }];

@NgModule({
    imports: [RouterModule.forChild(routes), DashboardComponent, StatsCardComponent]
})
export class DashboardModule {}
