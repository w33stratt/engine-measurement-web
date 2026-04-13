import { Component, DoCheck, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { NewInputFeatureState } from '../../../master-data/sub-pages/new-input/states/new-input.feature';
import { NewInputState } from '../../../master-data/sub-pages/new-input/states/new-input.selector';
import {
  PropertyFormDTO,
  SubFeatureFormDTO,
} from '../../dto/measurement-form.dto';

@Component({
  selector: 'app-form-number',
  templateUrl: './form-number.component.html',
  styleUrls: ['./form-number.component.css'],
})
export class FormNumberComponent implements OnInit, DoCheck {
  @Input() subFeatureForm: FormGroup<SubFeatureFormDTO>;
  @Input() index: number;

  newInput$: Observable<NewInputFeatureState>;
  formGroup: FormGroup<SubFeatureFormDTO> = new FormGroup<SubFeatureFormDTO>({
    label: new FormControl<string>('123'),
    inputType: new FormControl<string>('number'),
    properties: new FormGroup<PropertyFormDTO>({
      min: new FormControl<number>(0, [Validators.required]),
      max: new FormControl<number>(0, [Validators.required]),
    }),
    value: new FormControl<string | number | boolean>(''),
  });
  isEditMode: boolean = false;

  selections: any[];

  constructor(private readonly store: Store) {
    this.newInput$ = this.store.select(NewInputState);
    this.formGroup = this.subFeatureForm;

    this.formGroup?.controls.properties?.controls.min?.valueChanges.subscribe(
      (val) => {
        console.log('min changed', val);
      }
    );

    this.formGroup?.controls.properties?.controls.max?.valueChanges.subscribe(
      (val) => {
        console.log('max changed', val);
      }
    );
  }
  ngDoCheck(): void {
    this.formGroup = this.subFeatureForm;
  }

  onTagsChanged(event$: any): void {
    console.log('Event', event$);
  }

  ngOnInit(): void {}

  @Confirmable()
  saveSubFeature(): void {
    this.isEditMode = false;
  }
}
