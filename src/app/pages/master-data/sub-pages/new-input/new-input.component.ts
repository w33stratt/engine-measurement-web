import * as uuid from 'uuid';

import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, Subject, debounceTime, takeUntil } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FormGroupOf } from 'src/app/core/dto/form-group-of.dto';
import { HttpResult } from 'src/app/core/dto/http-result.dto';
import { BaseComponent } from 'src/app/core/interfaces/base.component.interface';
import { LoggerService } from 'src/app/core/services/logger.service';
import { MasterDataService } from 'src/app/pages/master-data/service/master-data.service';
import { EngineTypeDTO } from 'src/app/pages/master-data/sub-pages/engine-type/dto/engine-type.dto';
import { EngineTypeService } from 'src/app/pages/master-data/sub-pages/engine-type/engine-type.service';
import { EngineTypeFeatureState } from 'src/app/pages/master-data/sub-pages/engine-type/states/engine-type.feature';
import { EngineTypeState } from 'src/app/pages/master-data/sub-pages/engine-type/states/engine-type.selector';
import {
  SelectionDTO,
  SubFeatureDTO,
} from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';
import Swal from 'sweetalert2';
import { FormInputDTO } from '../../../measurement/dto/form-input.dto';
import {
  EngineFormDTO,
  FeatureFormDTO,
  MeasurementFormBuilderDTO,
  ModuleFormDTO,
  PropertyFormDTO,
  SearchFeatureDTO,
  SelectionFormDTO,
  SubFeatureFormDTO,
} from '../../../measurement/dto/measurement-form.dto';
import { MeasurementFormDTO } from '../../../measurement/dto/measurement.dto';
import { EngineInformationDto } from '../../../measurement/sub-pages/information/dto/engine-information-dto';
import { InformationService } from '../../../measurement/sub-pages/information/information.service';
import * as InformationAction from '../../../measurement/sub-pages/information/states/information.action';
import { FormMapperUtil } from '../../../measurement/utils/form-mapper.util';
import * as EngineTypeAction from '../engine-type/states/engine-type.action';
import * as NewInputFeatureAction from './states/new-input.action';
import { NewInputFeatureState } from './states/new-input.feature';
import { NewInputState } from './states/new-input.selector';

@Component({
  selector: 'app-new-input',
  templateUrl: './new-input.component.html',
  styleUrls: ['./new-input.component.css'],
  animations: [
    trigger('showHide', [
      state(
        'show',
        style({
          zIndex: 10,
        })
      ),
      state(
        'hide',
        style({
          zIndex: -50,
        })
      ),
      transition('show => hide', [animate('0.1s')]),
      transition('hide => show', [animate('0.9s')]),
    ]),
  ],
})
export class NewInputComponent implements BaseComponent {
  logger: LoggerService;
  private readonly unsubscribe$ = new Subject();
  isTemplate: boolean = true;

  newInput$: Observable<NewInputFeatureState>;
  engineTypeState$: Observable<EngineTypeFeatureState>;

  featureSourceSelections: SelectionDTO[] = [
    {
      id: 'new',
      name: 'New Input',
    },
    {
      id: 'existing',
      name: 'Duplicate feature',
    },
  ];

  featureSelected: SelectionDTO = this.featureSourceSelections[0];

  selectedFeatureSource: SelectionDTO = null;
  searchFeatureSelected: SelectionDTO[] = [];

  selectMeasurementForm = new FormGroup<FormGroupOf<EngineInformationDto>>({
    engineType: new FormControl<string>('', [Validators.required]),
    engineSerialNumber: new FormControl<string>('01', {
      validators: [Validators.required],
      updateOn: 'blur',
    }),
    inductionDate: new FormControl<string>('0001-01-01', [Validators.required]),
  });

  searchFeatureSource: FormGroup<{
    searchFeature: FormControl<string>;
  }> = new FormGroup<{
    searchFeature: FormControl<string>;
  }>({
    searchFeature: new FormControl<string>(''),
  });

  searchUsed: boolean[] = [];
  searchIndex: number = -1;

  measurementFormGroup: FormGroup<MeasurementFormBuilderDTO> = new FormGroup({
    engine: new FormGroup<EngineFormDTO>({
      name: new FormControl<string>(''),
    }),
    modules: new FormArray<FormGroup<ModuleFormDTO>>([]),
    measurementName: new FormControl<string>(''),
    inductionDate: new FormControl<string>(''),
    engineSerialNumber: new FormControl<string>(''),
  });

  // Component Data
  sources: FormInputDTO[] = [
    {
      type: 'dropdown',
      icon: 'chevron-double-down',
    },
    {
      type: 'boolean',
      icon: 'adjustments',
    },
    {
      type: 'number',
      icon: 'calculator',
    },
  ];

  selectedMeasurementId: string = '';

  activeModuleFormIndex: number = -1;
  activeModuleForm: FormGroup<ModuleFormDTO> = new FormGroup({
    code: new FormControl<string>(''),
    name: new FormControl<string>(''),
    features: new FormArray<FormGroup<FeatureFormDTO>>([]),
  });

  destinations: SubFeatureDTO[] = [];
  // End of Component Data

  loadedFeature: SearchFeatureDTO[][] = [];
  loadedSearchedFeature: SearchFeatureDTO[][];

  constructor(
    private readonly router: Router,
    private readonly store: Store,
    private readonly informationService: InformationService,
    private readonly engineTypeService: EngineTypeService,
    private readonly masterDataService: MasterDataService
  ) {
    this.logger = new LoggerService(NewInputComponent.name);
    this.newInput$ = this.store.select(NewInputState);
    this.engineTypeState$ = this.store.select(EngineTypeState);

    this.selectMeasurementForm.valueChanges
      .pipe(debounceTime(650))
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((formValue) => {
        console.log('formValue', formValue);
        if (
          this.selectMeasurementForm.controls.engineType.valid &&
          this.isTemplate
        ) {
          const templateEngineData: EngineInformationDto = {
            engineType: this.selectMeasurementForm.controls.engineType.value,
            engineSerialNumber: '01',
            inductionDate: '0001-01-01',
          };
          this.getMeasurementForm(templateEngineData as EngineInformationDto);
        } else if (this.selectMeasurementForm.valid) {
          this.getMeasurementForm(
            this.selectMeasurementForm.getRawValue() as EngineInformationDto
          );
        }
      });

    // this.activeModuleForm.valueChanges
    //   .pipe(debounceTime(650))
    //   .pipe(takeUntil(this.unsubscribe$))
    //   .subscribe((formValue) => {
    //     this.activeModuleForm.controls.features.controls.forEach((feature) => {
    //       console.log('search', feature.controls.name.value);
    //       if (feature.controls.name.valid) {
    //         this.getFeatureData(feature.controls.name.value);
    //       }
    //     });
    //   });

    this.searchFeatureSource.valueChanges
      .pipe(debounceTime(650))
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((formValue) => {
        console.log('search existing =>', this.searchIndex, formValue);
        this.getFeatureData(formValue.searchFeature, this.searchIndex);
      });
  }

  ngOnInit(): void {
    this.getEngineTypeList();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.unsubscribe();
    this.store.dispatch(EngineTypeAction.resetEngineTypeSelection());
    this.store.dispatch(InformationAction.setNullMeasurementForm());
  }

  toggleTemplate() {
    this.isTemplate = !this.isTemplate;

    if (this.isTemplate) {
      this.selectMeasurementForm.controls.engineSerialNumber.patchValue('1');
      this.selectMeasurementForm.controls.inductionDate.patchValue(
        '0001-01-01'
      );
    }
  }

  featureSelectionOnChange(selection: SelectionDTO, index: number): void {
    console.log('select', index, selection);
    this.searchFeatureSelected[index] = selection;
    this.featureSelected = selection;
  }

  setFeatureIndex(index: number) {
    this.searchIndex = index;
  }

  async getFeatureData(name: string, i: number): Promise<void> {
    try {
      console.log('Feature Data', name);
      this.loadedFeature[i] = [];
      this.loadedFeature[i] = await this.masterDataService.getFeature(name);
      this.searchUsed[i] = true;
    } catch (ex) {
      this.logger.error(ex);
    }
  }

  setActiveModuleForm(index: number): FormGroup<ModuleFormDTO> {
    const activeModule: FormGroup<ModuleFormDTO> =
      this.measurementFormGroup.controls.modules.controls[index];

    this.activeModuleFormIndex = index;
    this.activeModuleForm = activeModule;
    this.searchUsed = [];
    this.searchFeatureSelected = [];
    activeModule.controls.features.controls.forEach((feature) => {
      this.searchUsed.push(false);
      this.searchFeatureSelected.push(this.featureSourceSelections[0]);
    });
    return activeModule;
  }

  addSubFeature(source: FormInputDTO, featureIndex: number) {
    if (source.type == 'boolean') {
      const tempSubFeature: FormGroup<SubFeatureFormDTO> =
        new FormGroup<SubFeatureFormDTO>({
          uniqueId: new FormControl<string>(uuid.v4()),
          label: new FormControl<string>('', [Validators.required]),
          inputType: new FormControl<string>(source.type),
          value: new FormControl<string | number | boolean>(null),
        });

      this.activeModuleForm.controls.features.controls[
        featureIndex
      ].controls.subFeatures.push(tempSubFeature);
    }

    if (source.type == 'number') {
      const tempSubFeature: FormGroup<SubFeatureFormDTO> =
        new FormGroup<SubFeatureFormDTO>({
          uniqueId: new FormControl<string>(uuid.v4()),
          label: new FormControl<string>('', [Validators.required]),
          inputType: new FormControl<string>(source.type),
          value: new FormControl<string | number | boolean>(null),
          properties: new FormGroup<PropertyFormDTO>({
            min: new FormControl<number | string>(0, [
              Validators.required,
              Validators.pattern('^[a-zA-Z0-9]*[.]{0,1}[a-zA-Z0-9]*$'),
            ]),
            max: new FormControl<number | string>(0, [
              Validators.required,
              Validators.pattern('^[a-zA-Z0-9]*[.]{0,1}[a-zA-Z0-9]*$'),
            ]),
          }),
        });

      this.activeModuleForm.controls.features.controls[
        featureIndex
      ].controls.subFeatures.push(tempSubFeature);
    }

    if (source.type == 'dropdown') {
      const tempSubFeature: FormGroup<SubFeatureFormDTO> =
        new FormGroup<SubFeatureFormDTO>({
          uniqueId: new FormControl<string>(uuid.v4()),
          label: new FormControl<string>('', [Validators.required]),
          inputType: new FormControl<string>(source.type),
          value: new FormControl<string | number | boolean>(null),
          selections: new FormArray<FormGroup<SelectionFormDTO>>(
            [],
            [Validators.required]
          ),
        });

      this.activeModuleForm.controls.features.controls[
        featureIndex
      ].controls.subFeatures.push(tempSubFeature);
    }
  }

  addFeature(): void {
    const tempSubFeature: FormGroup<FeatureFormDTO> =
      new FormGroup<FeatureFormDTO>({
        name: new FormControl<string>('', [Validators.required]),
        subFeatures: new FormArray<FormGroup<SubFeatureFormDTO>>([]),
      });
    this.searchFeatureSelected.push(this.featureSourceSelections[0]);
    this.searchUsed.push(false);
    this.activeModuleForm.controls.features.push(tempSubFeature);
  }

  @Confirmable({
    title: 'Add New Module',
    html: 'You are going to Add New Module, Continue?',
  })
  addModule(): void {
    const newModule: FormGroup<ModuleFormDTO> = new FormGroup<ModuleFormDTO>({
      code: new FormControl<string>('Created Module'),
      name: new FormControl<string>(''),
      features: new FormArray<FormGroup<FeatureFormDTO>>([]),
    });

    this.measurementFormGroup.controls.modules.push(newModule);
  }

  @Confirmable({
    title: 'Your are going to Load Feature from Existing Data',
    html: 'It will replaced all your Existing Feature from this Feature',
  })
  selectFeature(feature: SearchFeatureDTO, featureIndex: number): void {
    console.log(featureIndex, feature.subFeatures);
    console.log('SubFeature');

    const tempFeature: FormGroup<FeatureFormDTO> =
      new FormGroup<FeatureFormDTO>({
        name: new FormControl<string>(feature.name, [Validators.required]),
        subFeatures: new FormArray<FormGroup<SubFeatureFormDTO>>([]),
      });

    this.activeModuleForm.controls.features.removeAt(featureIndex);
    this.activeModuleForm.controls.features.insert(featureIndex, tempFeature);
    // this.activeModuleForm.controls.features.controls[featureIndex].patchValue({
    //   name: feature.name,
    // });

    feature.subFeatures.forEach((subFeature) => {
      const tempSubFeature: FormGroup<SubFeatureFormDTO> =
        new FormGroup<SubFeatureFormDTO>({
          uniqueId: new FormControl<string>(subFeature.uniqueId),
          label: new FormControl<string>(subFeature.label),
          inputType: new FormControl<string>(subFeature.inputType),
          value: new FormControl<string | number | boolean>(
            subFeature.value,
            subFeature.inputType == 'number' && subFeature.properties != null
              ? [
                  Validators.min(Number(subFeature.properties.min)),
                  Validators.max(Number(subFeature.properties.max)),
                ]
              : []
          ),
        });

      if (subFeature.properties) {
        tempSubFeature.controls.properties = new FormGroup<PropertyFormDTO>({
          min: new FormControl<number>(Number(subFeature.properties.min)),
          max: new FormControl<number>(Number(subFeature.properties.max)),
        });
      }

      if (subFeature.selections) {
        tempSubFeature.controls.selections = new FormArray<
          FormGroup<SelectionFormDTO>
        >([]);

        subFeature.selections.forEach((selection) => {
          const tempSelection: FormGroup<SelectionFormDTO> =
            new FormGroup<SelectionFormDTO>({
              id: new FormControl<string>(selection.id),
              name: new FormControl<string>(selection.name),
            });

          tempSubFeature.controls.selections.push(tempSelection);
        });
      }

      this.activeModuleForm.controls.features.controls[
        featureIndex
      ].controls.subFeatures.push(tempSubFeature);

      this.searchFeatureSelected.push(this.featureSourceSelections[0]);
      this.searchUsed.push(false);
    });
  }

  goToMaster() {
    this.router.navigate(['/master-data/master-data/engine-type']);
  }

  @Confirmable({
    title: 'You are going to delete Module',
    html: 'Continue?',
  })
  removeModule(moduleIndex: number): void {
    this.activeModuleForm = null;
    this.activeModuleFormIndex = -1;
    this.measurementFormGroup.controls.modules.removeAt(moduleIndex);
  }

  @Confirmable({
    title: 'You are going to delete Sub Feature',
    html: 'Continue?',
  })
  removeSubFeature(featureIndex: number, subFeatureIndex: number): void {
    // featureForm.removeAt(subFeatureIndex);
    this.activeModuleForm.controls.features.controls[
      featureIndex
    ].controls.subFeatures.removeAt(subFeatureIndex);
  }

  @Confirmable({
    title: 'You are going to delete Feature',
    html: 'Continue?',
  })
  removeFeature(featureIndex: number): void {
    // featureForm.removeAt(subFeatureIndex);
    this.activeModuleForm.controls.features.removeAt(featureIndex);
  }

  @Confirmable({
    title: 'Are you sure?',
    html: 'You are going to Save All Data',
  })
  saveAllFeature() {
    if (this.measurementFormGroup.valid) {
      const measurementGroupValue: MeasurementFormDTO =
        this.measurementFormGroup.getRawValue() as unknown as MeasurementFormDTO;
      measurementGroupValue.uniqueId = this.selectedMeasurementId;

      this.informationService.updateValueMeasurementForm(
        measurementGroupValue,
        this.selectedMeasurementId
      );

      Swal.fire('Saved!', '', 'success');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Something went wrong!',
      });
    }
  }

  async getEngineTypeList(): Promise<void> {
    try {
      // TODO: Enable error handling. Especially for 404 error. THANSK!

      const engineTypeResponse: HttpResult<EngineTypeDTO[]> =
        await this.engineTypeService.getEngineTypeAll();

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

  onInsertItem(data: any) {
    const formInput: FormInputDTO = data.dragData;

    if (formInput.type == 'dropdown') {
      const subFeature: SubFeatureDTO = {
        uniqueId: uuid.v4(),
        label: '',
        inputType: 'dropdown',
        properties: null,
        selections: [],
        value: null,
      };

      this.store.dispatch(NewInputFeatureAction.onLoadData(subFeature));
    }

    if (formInput.type == 'boolean') {
      const subFeature: SubFeatureDTO = {
        uniqueId: uuid.v4(),
        label: '',
        inputType: 'boolean',
        properties: null,
        value: false,
      };

      this.store.dispatch(NewInputFeatureAction.onLoadData(subFeature));
    }

    if (formInput.type == 'number') {
      const subFeature: SubFeatureDTO = {
        uniqueId: uuid.v4(),
        label: '',
        inputType: 'number',
        properties: {
          min: 0,
          max: 0,
        },
        value: false,
      };

      this.store.dispatch(NewInputFeatureAction.onLoadData(subFeature));
    }
  }

  getMeasurementForm(engineInformationForm: EngineInformationDto): void {
    const measurementResponse: Observable<HttpResult<MeasurementFormDTO>> =
      this.informationService.getMeasurementFormByFilter(engineInformationForm);

    this.measurementFormGroup.controls.modules.clear();

    console.log('form reset', this.measurementFormGroup);
    measurementResponse.pipe(takeUntil(this.unsubscribe$)).subscribe(
      (value) => {
        console.log('Value.data oy => ', value.data);
        this.store.dispatch(
          InformationAction.onSelectMeasurementForm(value.data)
        );

        this.selectedMeasurementId = value.data.uniqueId;

        // TODO: Integrade Form With Actual Data
        this.measurementFormGroup = new FormGroup<MeasurementFormBuilderDTO>(
          FormMapperUtil(value.data)
        );

        this.measurementFormGroup.patchValue({
          inductionDate: new Date(value.data.inductionDate)
            .toISOString()
            .split('T')[0],
          engineSerialNumber: value.data.engineSerialNumber,
        });
      },
      (error: HttpErrorResponse) => {
        if (error.status == 404) {
          console.log(
            'Current => ',
            this.measurementFormGroup.controls.modules.value
          );
          this.store.dispatch(InformationAction.setNullMeasurementForm());
          this.activeModuleForm.reset();

          this.activeModuleFormIndex = -1;

          this.activeModuleForm = new FormGroup({
            code: new FormControl<string>(''),
            name: new FormControl<string>(''),
            features: new FormArray<FormGroup<FeatureFormDTO>>([]),
          });
          this.measurementFormGroup.reset();
          this.measurementFormGroup.controls.modules.clear();
          console.log(
            'Now => ',
            this.measurementFormGroup.controls.modules.value
          );

          Swal.fire({
            icon: 'warning',
            text:
              'No Data for ' +
              engineInformationForm.engineType +
              ', you can add new module first',
            showConfirmButton: false,
            timer: 2000,
          });
        }
      }
    );
  }
}
