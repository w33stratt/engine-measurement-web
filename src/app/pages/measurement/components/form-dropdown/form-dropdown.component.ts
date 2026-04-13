import { Component, DoCheck, Input, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { SelectionDTO } from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';
import { NewInputFeatureState } from '../../../master-data/sub-pages/new-input/states/new-input.feature';
import { NewInputState } from '../../../master-data/sub-pages/new-input/states/new-input.selector';
import {
  SelectionFormDTO,
  SubFeatureFormDTO,
} from '../../dto/measurement-form.dto';

@Component({
  selector: 'app-form-dropdown',
  templateUrl: './form-dropdown.component.html',
  styleUrls: ['./form-dropdown.component.css'],
})
export class FormDropdownComponent implements OnInit, DoCheck {
  @Input() subFeatureForm: FormGroup<SubFeatureFormDTO>;
  @Input() index: number;

  newInput$: Observable<NewInputFeatureState>;
  formGroup: FormGroup<SubFeatureFormDTO> = new FormGroup({
    label: new FormControl<string>('123'),
    inputType: new FormControl<string>('dropdown'),
  });

  selectionFormGroup: FormGroup = new FormGroup({
    selections: new FormControl<SelectionDTO[]>([{ id: 'value', name: 'key' }]),
  });

  isEditMode: boolean = false;

  selections: SelectionDTO[] = [];

  constructor(private readonly store: Store) {
    this.newInput$ = this.store.select(NewInputState);
    this.selectionFormGroup.valueChanges.subscribe((val) => {
      console.log('value', val);
    });
  }
  ngDoCheck(): void {
    this.formGroup = this.subFeatureForm;
  }

  onTagEdited(data: any): void {
    const selections: SelectionDTO[] = data as SelectionDTO[];
    const tempSelections: SelectionDTO[] = [];

    const tempSubFeatureFormArray: FormArray<FormGroup<SelectionFormDTO>> =
      new FormArray<FormGroup<SelectionFormDTO>>([]);

    selections.forEach((selection) => {
      const tempSelection: FormGroup<SelectionFormDTO> =
        new FormGroup<SelectionFormDTO>({
          id: new FormControl<string>(selection.id),
          name: new FormControl<string>(selection.name),
        });

      tempSubFeatureFormArray.push(tempSelection);
      tempSelections.push(selection);
    });

    console.log('This form => ', tempSubFeatureFormArray);

    this.formGroup.controls.selections = tempSubFeatureFormArray;
    this.formGroup.controls.label.patchValue(
      this.formGroup.controls.label.value.trim()
    );
    this.formGroup.get('selections');
  }

  ngOnInit(): void {
    this.subFeatureForm.controls.selections.value.forEach((selection) => {
      this.selections.push(selection as SelectionDTO);
    });
  }

  onTextChange($event: Event): void {
    console.log('Event triggered', $event);
  }

  enableEditMode(): void {
    this.isEditMode = true;
  }

  disableEditMode(): void {
    this.isEditMode = false;
  }

  @Confirmable()
  saveSubFeature(): void {
    this.isEditMode = false;
  }
}
