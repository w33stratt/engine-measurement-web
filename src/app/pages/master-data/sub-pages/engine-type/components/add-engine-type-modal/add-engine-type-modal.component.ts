import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject, takeUntil } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FormGroupOf } from 'src/app/core/dto/form-group-of.dto';
import { LocalStorageServiceInterface } from 'src/app/core/interfaces/localstorage.service.interface';
import { LocalstorageService } from 'src/app/core/services/localstorage.service';
import { LoggerService } from 'src/app/core/services/logger.service';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { InformationService } from 'src/app/pages/measurement/sub-pages/information/information.service';
import { PersonalInformation } from 'src/app/shared/components/sidebar/interfaces/sidebar.interface';
import { SelectionDTO } from '../../../sub-feature/dto/sub-feature.dto';
import {
  InsertEngineTypeDTO,
  InsertEngineTypeExistingDTO,
} from '../../dto/engine-type.dto';
import { EngineTypeService } from '../../engine-type.service';
import { EngineTypeFeatureState } from '../../states/engine-type.feature';
import { EngineTypeState } from '../../states/engine-type.selector';

@Component({
  selector: 'app-add-engine-type-modal',
  templateUrl: './add-engine-type-modal.component.html',
  styleUrls: ['./add-engine-type-modal.component.css'],
})
export class AddEngineTypeModalComponent implements OnInit {
  userInfo: PersonalInformation;
  localSerive: LocalStorageServiceInterface;
  logger: LoggerService;

  private readonly unsubscribe$ = new Subject();
  @Output() refetchData: EventEmitter<void> = new EventEmitter<void>();

  selectedEngine: SelectionDTO = <SelectionDTO>{};
  selectedMeasurementId: string = '';

  engineTypeState$: Observable<EngineTypeFeatureState>;

  constructor(
    private readonly informationService: InformationService,
    private readonly engineTypenService: EngineTypeService,
    private readonly soeService: UserSoeService,
    private readonly store: Store
  ) {
    this.logger = new LoggerService(AddEngineTypeModalComponent.name);
    this.localSerive = new LocalstorageService();
    this.engineTypeState$ = this.store.select(EngineTypeState);
  }

  formGroup = new FormGroup<FormGroupOf<InsertEngineTypeDTO>>({
    name: new FormControl<string>('', [Validators.required]),
    createdBy: new FormControl<string>('', [Validators.required]),
    existing: new FormControl<boolean>(null, [Validators.required]),
  });

  formGroupExisting = new FormGroup<FormGroupOf<InsertEngineTypeExistingDTO>>({
    destination: new FormControl<string>('', [Validators.required]),
    origin: new FormControl<string>('', [Validators.required]),
    existing: new FormControl<boolean>(true, [Validators.required]),
  });

  resetForm() {
    this.formGroup.reset();
  }

  @Confirmable()
  submitEngineType() {
    const newEngineType: InsertEngineTypeExistingDTO = {
      existing: false,
      destination: this.formGroupExisting.controls.destination.value,
      origin: '',
    };

    try {
      var self = this;
      this.engineTypenService
        .inputEngineType(newEngineType)

        .pipe(takeUntil(this.unsubscribe$))
        .subscribe({
          complete() {
            self.refetchData.emit();
          },
        });
      this.refetchData.emit();
    } catch (e) {
      this.logger.log('error', e);
    }
  }

  @Confirmable()
  submitEngineTypeExisting() {
    const newEngineTypeExisting: InsertEngineTypeExistingDTO = {
      existing: true,
      destination: this.formGroupExisting.controls.destination.value,
      origin: this.formGroupExisting.controls.origin.value,
    };

    try {
      var self = this;
      this.engineTypenService
        .inputEngineType(newEngineTypeExisting)

        .pipe(takeUntil(this.unsubscribe$))
        .subscribe({
          complete() {
            self.refetchData.emit();
          },
        });
    } catch (e) {
      this.logger.log('error', e);
    }
  }

  selectedDropdown(selectedEngine: SelectionDTO) {
    this.selectedEngine = selectedEngine;
    console.log('selected Engine', selectedEngine);
    // this.measurementFormGroup.controls.engineType.patchValue(selectedEngine.name)
  }

  ngOnInit(): void {
    const _tempObject: PersonalInformation =
      this.soeService.getPersonalInformationFromCache();

    this.userInfo = _tempObject;
  }
}
