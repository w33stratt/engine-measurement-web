import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LetModule, PushModule } from '@ngrx/component';
import { StoreModule } from '@ngrx/store';
import { NgDragDropModule } from 'ng-drag-drop';
import { HeroIconModule } from 'ng-heroicon';
import { TagInputModule } from 'ngx-chips';
import { DateFnsModule, FormatDistancePipeModule } from 'ngx-date-fns';
import { SharedModule } from 'src/app/shared/shared.module';
import { InformationService } from '../measurement/sub-pages/information/information.service';
import { InformationFeature } from '../measurement/sub-pages/information/states/information.feature';
import { MasterDataRoutingModule } from './master-data-routing.module';
import { MasterDataComponent } from './master-data.component';
import { MasterDataService } from './service/master-data.service';
import { AddEngineTypeModalComponent } from './sub-pages/engine-type/components/add-engine-type-modal/add-engine-type-modal.component';
import { EditEngineTypeModalComponent } from './sub-pages/engine-type/components/edit-engine-type-modal/edit-engine-type-modal.component';
import { EngineTypeComponent } from './sub-pages/engine-type/engine-type.component';
import { EngineTypeService } from './sub-pages/engine-type/engine-type.service';
import { EngineTypeFeature } from './sub-pages/engine-type/states/engine-type.feature';
import { FeatureComponent } from './sub-pages/feature/feature.component';
import { ModuleComponent } from './sub-pages/module/module.component';
import { NewInputFeature } from './sub-pages/new-input/states/new-input.feature';
import { SubFeatureComponent } from './sub-pages/sub-feature/sub-feature.component';

@NgModule({
  declarations: [
    MasterDataComponent,
    FeatureComponent,
    SubFeatureComponent,
    ModuleComponent,
    EngineTypeComponent,
    AddEngineTypeModalComponent,
    EditEngineTypeModalComponent,
  ],
  imports: [
    FormsModule,
    SharedModule,
    LetModule,
    PushModule,
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule,
    MasterDataRoutingModule,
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
export class MasterDataModule {}
