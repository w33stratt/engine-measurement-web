import Swal from 'sweetalert2';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject, takeUntil } from 'rxjs';
import { HttpResult } from 'src/app/core/dto/http-result.dto';
import { MeasurementFormDTO, ModuleDTO } from '../../dto/measurement.dto';
import { InformationService } from './information.service';
import { InformationFeatureState } from './states/information.feature';
import { InformationState } from './states/information.selector';

import { HttpErrorResponse } from '@angular/common/http';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FormGroupOf } from 'src/app/core/dto/form-group-of.dto';
import { EngineTypeDTO } from 'src/app/pages/master-data/sub-pages/engine-type/dto/engine-type.dto';
import { EngineTypeService } from 'src/app/pages/master-data/sub-pages/engine-type/engine-type.service';
import { EngineTypeFeatureState } from 'src/app/pages/master-data/sub-pages/engine-type/states/engine-type.feature';
import { EngineTypeState } from 'src/app/pages/master-data/sub-pages/engine-type/states/engine-type.selector';
import { SelectionDTO } from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';
import { v4 as uuidv4 } from 'uuid';
import * as EngineTypeAction from '../../../master-data/sub-pages/engine-type/states/engine-type.action';
import {
  EngineFormDTO,
  MeasurementFormBuilderDTO,
  ModuleFormDTO,
  SelectionFormDTO,
} from '../../dto/measurement-form.dto';
import { FormMapperUtil } from '../../utils/form-mapper.util';
import * as InformationAction from '../information/states/information.action';
import { EngineInformationDto } from './dto/engine-information-dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-information',
  templateUrl: './information.component.html',
  styleUrls: ['./information.component.css'],
})
export class InformationComponent implements OnInit, OnDestroy {
  measurementForm$: Observable<InformationFeatureState>;
  engineTypeState$: Observable<EngineTypeFeatureState>;
  private readonly unsubscribe$ = new Subject();

  summaryProgressTotal: number = 0;
  modulePersentage: number = 0;
  totalModule: number = 0;
  totalModulePersentage: number = 0;

  selectedMeasurementId: string = '';

  measurementFormGroup: FormGroup<MeasurementFormBuilderDTO> = new FormGroup({
    engine: new FormGroup<EngineFormDTO>({
      name: new FormControl<string>(''),
    }),
    modules: new FormArray<FormGroup<ModuleFormDTO>>([]),
    measurementName: new FormControl<string>(''),
    inductionDate: new FormControl<string>(''),
    engineSerialNumber: new FormControl<string>(''),
  });

  formGroup = new FormGroup<FormGroupOf<EngineInformationDto>>({
    engineType: new FormControl<string>('', [Validators.required]),
    engineSerialNumber: new FormControl<string>('', {
      validators: [Validators.required],
      // updateOn: 'blur',
    }),
    inductionDate: new FormControl<string>('', [Validators.required]),
  });

  editMode: boolean = false;
  activeModuleFormIndex: number = -1;
  activeModuleForm: FormGroup<ModuleFormDTO>;

  selectedEngine: SelectionDTO = <SelectionDTO>{};
  isUpdating: boolean = true;

  constructor(
    private readonly informationService: InformationService,
    private readonly engineTypenService: EngineTypeService,
    private readonly router: Router,
    private readonly store: Store
  ) {
    this.measurementForm$ = this.store.select(InformationState);
    this.engineTypeState$ = this.store.select(EngineTypeState);

    // has been handled via button
    // this.formGroup.valueChanges
    //   .pipe(debounceTime(650))
    //   .subscribe((formValue) => {
    //     if (this.formGroup.valid) {
    //       const measurementValue: EngineInformationDto =
    //         this.formGroup.getRawValue() as EngineInformationDto;
    //       console.log('measurementValue ok mantap', measurementValue);
    //       this.getMeasurementForm(measurementValue);
    //     }
    //   });
  }
  ngOnDestroy(): void {
    this.store.dispatch(InformationAction.setNullMeasurementForm());
    this.store.dispatch(EngineTypeAction.resetEngineTypeSelection());
    this.unsubscribe$.unsubscribe();
  }
  ngOnInit(): void {
    this.getEngineTypeList();
  }

  getDate() {
    return new Date();
  }

  search() {
    const measurementValue: EngineInformationDto =
      this.formGroup.getRawValue() as EngineInformationDto;
    console.log('measurementValue ok mantap', measurementValue);
    this.getMeasurementForm(measurementValue);
  }

  async getEngineTypeList(): Promise<void> {
    try {
      // TODO: Enable error handling. Especially for 404 error. THANSK!

      const engineTypeResponse: HttpResult<EngineTypeDTO[]> =
        await this.engineTypenService.getEngineTypeAll();

      this.store.dispatch(EngineTypeAction.onRemoveEngineType());
      this.store.dispatch(EngineTypeAction.resetEngineTypeSelection());
      engineTypeResponse.data.forEach((engineType) => {
        this.store.dispatch(EngineTypeAction.onLoadData(engineType));
        this.store.dispatch(
          EngineTypeAction.setSelectionsEngineType({
            id: engineType.name,
            name: engineType.name,
          })
        );
      });
    } catch (ex) {
      this.store.dispatch(InformationAction.setNullMeasurementForm());
    }
  }

  generateDropdownSelections(
    featureSelection: FormArray<FormGroup<SelectionFormDTO>>
  ): SelectionDTO[] {
    let selections: SelectionDTO[] = [];

    featureSelection.controls.forEach((e) => {
      selections.push(e.value as SelectionDTO);
    });

    // featureSelection.c
    return selections;
  }

  setActiveModuleForm(index: number): FormGroup<ModuleFormDTO> {
    const activeModule: FormGroup<ModuleFormDTO> =
      this.measurementFormGroup.controls.modules.controls[index];

    this.activeModuleFormIndex = index;
    this.activeModuleForm = activeModule;

    this.editMode = false;

    return activeModule;
  }

  @Confirmable({
    title: 'Input new information?',
    html: `You will add new information. make sure your previous data was saved. Continue?`,
    icon: 'success',
    confirmButtonText: 'Yes, input information',
    denyButtonText: "No, i'm not sure",
  })
  getMeasurementForm(engineInformationForm: EngineInformationDto): void {
    let engineType: string = engineInformationForm.engineType;

    this.isUpdating = true;

    const measurementResponse: Observable<HttpResult<MeasurementFormDTO>> =
      this.informationService.getMeasurementFormByFilter(engineInformationForm);

    this.measurementFormGroup.controls.modules.clear();

    measurementResponse.pipe(takeUntil(this.unsubscribe$)).subscribe(
      (value) => {
        console.log(value.data.engineSerialNumber, value.data);
        this.store.dispatch(
          InformationAction.onSelectMeasurementForm(value.data)
        );

        this.selectedMeasurementId = value.data.uniqueId;

        // TODO: Integrade Form With Actual Data
        const formValue: MeasurementFormBuilderDTO = FormMapperUtil(value.data);
        console.log('FormMapperValue0', formValue);

        // this.measurementFormGroup.patchValue({
        //   modules: formValue.modules.getRawValue()
        // });
        const tempMeasurementFormGroup: FormGroup<MeasurementFormBuilderDTO> =
          new FormGroup<MeasurementFormBuilderDTO>(formValue);

        console.log('Temp Measurement Value => ', tempMeasurementFormGroup);

        this.measurementFormGroup.reset();
        this.measurementFormGroup = tempMeasurementFormGroup;

        if (formValue.modules.controls.length > 0) {
          this.setActiveModuleForm(0);
        }

        this.measurementFormGroup.valueChanges
          .pipe(takeUntil(this.unsubscribe$))
          .subscribe((sub) => {
            console.log('Changed => ', sub);
          });
      },
      (error: HttpErrorResponse) => {
        this.store.dispatch(InformationAction.setNullMeasurementForm());
        if (error.status == 404) {
          this.isUpdating = false;

          const templateEngineData: EngineInformationDto = {
            engineType: engineInformationForm.engineType,
            engineSerialNumber: '01',
            inductionDate: '0001-01-01',
          };

          const measurementResponse: Observable<
            HttpResult<MeasurementFormDTO>
          > =
            this.informationService.getMeasurementFormByFilter(
              templateEngineData
            );

          this.measurementFormGroup.controls.modules.clear();

          measurementResponse.pipe(takeUntil(this.unsubscribe$)).subscribe(
            (value) => {
              console.log('Value.data oy => ', value.data);
              this.store.dispatch(
                InformationAction.onSelectMeasurementForm(value.data)
              );

              // TODO: Test
              // this.selectedMeasurementId = value.data.uniqueId;
              this.selectedMeasurementId = uuidv4();

              // TODO: Integrade Form With Actual Data
              // this.measurementFormGroup = new FormGroup<MeasurementFormBuilderDTO>(
              //   FormMapperUtil(value.data)
              // );
              const formValue: MeasurementFormBuilderDTO = FormMapperUtil(
                value.data,
                true
              );

              console.log('FormMapperValue0', formValue);
              const tempMeasurementFormGroup: FormGroup<MeasurementFormBuilderDTO> =
                new FormGroup<MeasurementFormBuilderDTO>(formValue);

              console.log(
                'Temp Measurement Value => ',
                tempMeasurementFormGroup
              );

              this.measurementFormGroup.reset();
              this.measurementFormGroup = tempMeasurementFormGroup;

              if (formValue.modules.controls.length > 0) {
                this.setActiveModuleForm(0);
              }

              this.measurementFormGroup.valueChanges
                .pipe(takeUntil(this.unsubscribe$))
                .subscribe((sub) => {
                  console.log('Changed => ', sub);
                });

              // TODO: Replace with new UniqueID (UUIDv4)
              this.measurementFormGroup.patchValue({
                inductionDate: engineInformationForm.inductionDate,
                engineSerialNumber: engineInformationForm.engineSerialNumber,
              });
            },
            (error: HttpErrorResponse) => {
              this.store.dispatch(InformationAction.setNullMeasurementForm());
              if (error.status == 404) {
                Swal.fire({
                  icon: 'warning',
                  text:
                    'No Data for ' +
                    engineType +
                    ', you can add new module first',
                  showCancelButton: true,
                }).then((result) => {
                  /* Read more about isConfirmed, isDenied below */
                  if (result.isConfirmed) {
                    this.router.navigate(['/master-data/master-data/feature-paramter']);
                  }
                });
              }
            }
          );
        }
      }
    );
  }

  filledPersentage(index: number) {
    const activeModule: FormGroup<ModuleFormDTO> =
      this.measurementFormGroup.controls.modules.controls[index];

    let finalPersentage = '';
    let totalSub = 0;
    let subValid = 0;

    if (activeModule?.controls.features?.length > 0) {
      activeModule.controls.features.controls.forEach((feature) => {
        feature.controls.subFeatures.controls.forEach((subFeature) => {
          if (subFeature.valid) {
            subValid++;
          }
          totalSub++;
        });
      });

      this.modulePersentage = (subValid / totalSub) * 100;

      finalPersentage = Math.round(this.modulePersentage).toFixed();
      if (subValid == 0 && totalSub == 0) {
        return (finalPersentage = 'incomplete');
      }
    } else {
      finalPersentage = '0';
    }

    return parseFloat(finalPersentage);
  }

  summaryPersentage() {
    this.totalModule = 0;
    this.totalModulePersentage = 0;

    let totalSub = 0;
    let subValid = 0;
    this.measurementFormGroup.controls.modules.controls.forEach((module) => {
      module.controls.features.controls.forEach((feature) => {
        feature.controls.subFeatures.controls.forEach((subFeature) => {
          if (subFeature.valid) {
            subValid++;
          }
          totalSub++;
        });
      });
    });

    this.summaryProgressTotal = (subValid / totalSub) * 100;

    return Math.round(this.summaryProgressTotal).toFixed();
  }

  @Confirmable({
    title: 'Are you sure?',
    html: 'You are going to Save All Data',
  })
  submit() {
    // if (this.measurementFormGroup.valid) {
    //   const measurementGroupValue: MeasurementFormDTO =
    //     this.measurementFormGroup.getRawValue() as unknown as MeasurementFormDTO;
    //   measurementGroupValue.uniqueId = this.selectedMeasurementId;

    //   if (this.isUpdating) {
    //     this.informationService.updateValueMeasurementForm(
    //       measurementGroupValue,
    //       this.selectedMeasurementId
    //     );
    //   } else {
    //     this.informationService.storeNewMeasurementForm(measurementGroupValue);
    //   }

    //   Swal.fire({
    //     icon: 'success',
    //     text: 'Data saved successfully',
    //     showConfirmButton: false,
    //     timer: 2000,
    //   });
    // } else {
    //   Swal.fire({
    //     icon: 'error',
    //     title: 'Oops...',
    //     text: 'Something went wrong!',
    //   });
    // }

    const measurementGroupValue: MeasurementFormDTO =
      this.measurementFormGroup.getRawValue() as unknown as MeasurementFormDTO;
    measurementGroupValue.uniqueId = this.selectedMeasurementId;

    if (this.isUpdating) {
      this.informationService.updateValueMeasurementForm(
        measurementGroupValue,
        this.selectedMeasurementId
      );
    } else {
      this.informationService.storeNewMeasurementForm(measurementGroupValue);
    }

    Swal.fire({
      icon: 'success',
      text: 'Data saved successfully',
      showConfirmButton: false,
      timer: 2000,
    });

    this.editMode = false;
    this.resetForm();
  }

  resetForm() {
    // this.measurementFormGroup.reset()
  }

  editForm() {
    this.editMode = true;
  }

  selectModule(selectedModule: ModuleDTO, moduleIndex: number) {
    this.store.dispatch(InformationAction.onSelectModule(selectedModule));
    if (this.editMode) {
      this.submit();
    }
  }

  selectedDropdown(selectedEngine: SelectionDTO) {
    this.selectedEngine = selectedEngine;
    console.log(selectedEngine);
    // this.measurementFormGroup.controls.engineType.patchValue(selectedEngine.name)
  }

  selectedRadio(val: boolean) {
    console.log('radio =>', val);
  }
}
