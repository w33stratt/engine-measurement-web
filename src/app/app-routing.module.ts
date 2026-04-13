import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    title: 'Home',
    data: {
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./pages/home/home.module').then((m) => m.HomeModule),
    //canActivate: [AuthGuard],
  },
  {
    path: 'measurement',
    title: 'Measurement',
    data: {
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./pages/measurement/measurement.module').then(
        (m) => m.MeasurementModule
      ),
    //canActivate: [AuthGuard],
  },
  
  {
    path: 'master-data',
    title: 'Master-Data',
    data: {
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./pages/master-data/master-data.module').then(
        (m) => m.MasterDataModule
      ),
    //canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {initialNavigation: 'enabledNonBlocking', preloadingStrategy: PreloadAllModules})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
