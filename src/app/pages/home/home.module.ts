import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { HeroIconModule } from 'ng-heroicon';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { DashboardComponent } from './sub-pages/dashboard/dashboard.component';


@NgModule({
  declarations: [
    HomeComponent,
    DashboardComponent
  ],
  imports: [
    CommonModule,
    HeroIconModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
