import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterDataComponent } from './master-data.component';
import { EngineTypeComponent } from './sub-pages/engine-type/engine-type.component';
import { NewInputComponent } from './sub-pages/new-input/new-input.component';

const routes: Routes = [
  { path: '', component: MasterDataComponent },
  {
    path: 'master-data',
    children: [
      { path: 'feature-parameter', component: NewInputComponent },
      { path: 'engine-type', component: EngineTypeComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MasterDataRoutingModule {}
