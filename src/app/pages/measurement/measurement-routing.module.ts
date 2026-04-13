import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MeasurementComponent } from './measurement.component';
import { InformationComponent } from './sub-pages/information/information.component';

const routes: Routes = [
  { path: '', component: MeasurementComponent },
  {
    path: 'measurement',
    children: [{ path: 'input-measurement', component: InformationComponent }],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MeasurementRoutingModule {}
