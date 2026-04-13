import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LetModule, PushModule } from '@ngrx/component';
import { StoreModule } from '@ngrx/store';
import { NgDragDropModule } from 'ng-drag-drop';
import { HeroIconModule } from 'ng-heroicon';
import { TagInputModule } from 'ngx-chips';
import { DateFnsModule, FormatDistancePipeModule } from 'ngx-date-fns';
import { SharedModule } from 'src/app/shared/shared.module';
import { NewInputComponent } from '../master-data/sub-pages/new-input/new-input.component';
import { FormDropdownComponent } from './components/form-dropdown/form-dropdown.component';
import { MeasurementRoutingModule } from './measurement-routing.module';
import { MeasurementComponent } from './measurement.component';
import { SelectModuleComponent } from './sub-pages/information/components/select-module/select-module.component';
import { InformationComponent } from './sub-pages/information/information.component';

import { HttpClientModule } from '@angular/common/http';
import { MasterDataService } from '../master-data/service/master-data.service';
import { EngineTypeService } from '../master-data/sub-pages/engine-type/engine-type.service';
import { EngineTypeFeature } from '../master-data/sub-pages/engine-type/states/engine-type.feature';
import { NewInputFeature } from '../master-data/sub-pages/new-input/states/new-input.feature';
import { FormBooleanComponent } from './components/form-boolean/form-boolean.component';
import { FormNumberComponent } from './components/form-number/form-number.component';
import { InformationService } from './sub-pages/information/information.service';
import { InformationFeature } from './sub-pages/information/states/information.feature';

@NgModule({
  declarations: [
    MeasurementComponent,
    InformationComponent,
    NewInputComponent,
    SelectModuleComponent,
    FormDropdownComponent,
    FormBooleanComponent,
    FormNumberComponent,
  ],
  imports: [
    FormsModule,
    SharedModule,
    LetModule,
    PushModule,
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule,
    MeasurementRoutingModule,
    HeroIconModule,
    DateFnsModule.forRoot(),
    NgDragDropModule.forRoot(),
    FormatDistancePipeModule,
    TagInputModule,
    StoreModule.forFeature(NewInputFeature),
    StoreModule.forFeature(InformationFeature),
    StoreModule.forFeature(EngineTypeFeature),
  ],
  providers: [InformationService, EngineTypeService, MasterDataService],
})
export class MeasurementModule {}
