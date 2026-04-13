import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FormGroupOf } from 'src/app/core/dto/form-group-of.dto';
import { LocalStorageServiceInterface } from 'src/app/core/interfaces/localstorage.service.interface';
import { LocalstorageService } from 'src/app/core/services/localstorage.service';
import { LoggerService } from 'src/app/core/services/logger.service';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { PersonalInformation } from 'src/app/shared/components/sidebar/interfaces/sidebar.interface';
import { InsertEngineTypeDTO } from '../../dto/engine-type.dto';
import { SelectedMeasurementFormInterface } from '../../dto/selected-engine-type.dto';
import { UpdateEngineTypeDTO } from '../../dto/update-engine-type.dto';
import { EngineTypeService } from '../../engine-type.service';

@Component({
  selector: 'app-edit-engine-type-modal',
  templateUrl: './edit-engine-type-modal.component.html',
  styleUrls: ['./edit-engine-type-modal.component.css'],
})
export class EditEngineTypeModalComponent implements OnInit, OnDestroy {
  localSerive: LocalStorageServiceInterface;
  userInfo: PersonalInformation;
  logger: LoggerService;

  private readonly unsubscribe$ = new Subject();

  @Input() selectedMeasurementForm: SelectedMeasurementFormInterface;
  @Output() refetchData: EventEmitter<void> = new EventEmitter<void>();

  constructor(
    private readonly engineTypenService: EngineTypeService,
    private readonly soeService: UserSoeService,
  ) {
    this.logger = new LoggerService(EditEngineTypeModalComponent.name);
    this.localSerive = new LocalstorageService();
  }
  ngOnDestroy(): void {
    this.unsubscribe$.unsubscribe();
  }

  formGroup = new FormGroup<FormGroupOf<InsertEngineTypeDTO>>({
    name: new FormControl<string>('', [Validators.required]),
    createdBy: new FormControl<string>('', [Validators.required]),
    existing: new FormControl<boolean>(null, [Validators.required]),
  });

  resetForm() {
    this.formGroup.reset();
  }

  @Confirmable()
  submitEngineType() {
    try {
      const newData: UpdateEngineTypeDTO = {
        name: this.formGroup.controls.name.value,
        uuid: this.selectedMeasurementForm.uuid,
      };

      var self = this;
      this.engineTypenService
        .updateEngineType(newData, this.selectedMeasurementForm.name)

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

  ngOnInit(): void {
    const _tempObject: PersonalInformation =
      this.soeService.getPersonalInformationFromCache();

    this.userInfo = _tempObject;
  }
}
