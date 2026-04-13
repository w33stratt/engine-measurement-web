import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeroIconModule } from 'ng-heroicon';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserSoeService } from '../core/services/user.soe.service';
import { AccordionComponent } from './components/accordion/accordion.component';
import { AccordionItemComponent } from './components/accordion/components/accordion-item/accordion-item.component';
import { AlertComponent } from './components/alert/alert.component';
import { ButtonToggleComponent } from './components/button-toggle/button-toggle.component';
import { ButtonComponent } from './components/button/button.component';
import { CardComponent } from './components/card/card.component';
import { ChipComponent } from './components/chip/chip.component';
import { ContainerComponent } from './components/container/container.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { FormValueComponent } from './components/form-value/form-value.component';
import { HeaderbarComponent } from './components/headerbar/headerbar.component';
import { InputComponent } from './components/input/input.component';
import { LayoutComponent } from './components/layout/layout.component';
import { LoadingComponent } from './components/loading/loading.component';
import { ModalComponent } from './components/modal/modal.component';
import { ForbiddenComponent } from './components/pages/forbidden/forbidden.component';
import { NotFoundComponent } from './components/pages/not-found/not-found.component';
import { PersonnelChipComponent } from './components/personnel-chip/personnel-chip.component';
import { RadioButtonComponent } from './components/radio-button/radio-button.component';
import { SelectComponent } from './components/select/select.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TabItemComponent } from './components/tab/components/tab-item/tab-item.component';
import { TabComponent } from './components/tab/tab.component';
import { TabulatorComponent } from './components/tabulator/tabulator.component';
import { NoDataComponent } from './errors/no-data/no-data.component';
import { TooltipModule } from './modules/tooltip/tooltip.module';
import { NegativeToPositivePipe } from './pipes/negative-to-positive.pipe';
import { RemoveHtmlPipe } from './pipes/remove-html.pipe';
import { RemoveSpecialCharacterPipe } from './pipes/remove-special-character.pipe';
import { TransformAcronymPipe } from './pipes/transform-acronym.pipe';
import { TransformTitleCasePipe } from './pipes/transform-title-case.pipe';
import { StepperContentComponent } from './stepper/components/stepper-content/stepper-content.component';
import { StepperComponent } from './stepper/stepper.component';

@NgModule({
  declarations: [
    RemoveHtmlPipe,
    LayoutComponent,
    SidebarComponent,
    SelectComponent,
    HeaderbarComponent,
    ModalComponent,
    TransformTitleCasePipe,
    TransformAcronymPipe,
    ContainerComponent,
    LoadingComponent,
    ButtonComponent,
    TabComponent,
    TabItemComponent,
    AccordionComponent,
    AccordionItemComponent,
    CardComponent,
    PersonnelChipComponent,
    ChipComponent,
    NegativeToPositivePipe,
    StepperComponent,
    StepperContentComponent,
    RemoveSpecialCharacterPipe,
    TabulatorComponent,
    NoDataComponent,
    AlertComponent,
    ForbiddenComponent,
    NotFoundComponent,
    InputComponent,
    ButtonToggleComponent,
    DropdownComponent,
    RadioButtonComponent,
    FormValueComponent,

  ],
  imports: [
    RouterModule,
    CommonModule,
    HeroIconModule,
    TooltipModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  exports: [
    RemoveHtmlPipe,
    TransformTitleCasePipe,
    TransformAcronymPipe,
    NegativeToPositivePipe,
    RemoveSpecialCharacterPipe,
    LayoutComponent,
    HeaderbarComponent,
    ModalComponent,
    SelectComponent,
    ContainerComponent,
    ButtonComponent,
    LoadingComponent,
    TabComponent,
    TabItemComponent,
    NoDataComponent,
    HeaderbarComponent,
    AccordionComponent,
    AccordionItemComponent,
    CardComponent,
    ChipComponent,
    PersonnelChipComponent,
    StepperComponent,
    StepperContentComponent,
    TabulatorComponent,
    ButtonToggleComponent,
    DropdownComponent,
    InputComponent,
    RadioButtonComponent,
    FormValueComponent,
    AlertComponent,
  ],
  providers: [UserSoeService],
})
export class SharedModule { }
