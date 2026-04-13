import { Component, DoCheck, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { NewInputFeatureState } from '../../../master-data/sub-pages/new-input/states/new-input.feature';
import { NewInputState } from '../../../master-data/sub-pages/new-input/states/new-input.selector';
import { SubFeatureFormDTO } from '../../dto/measurement-form.dto';

@Component({
  selector: 'app-form-boolean',
  templateUrl: './form-boolean.component.html',
  styleUrls: ['./form-boolean.component.css'],
})
export class FormBooleanComponent implements OnInit, DoCheck {
  @Input() subFeatureForm: FormGroup<SubFeatureFormDTO>;
  @Input() index: number;

  newInput$: Observable<NewInputFeatureState>;
  formGroup: FormGroup<SubFeatureFormDTO> = new FormGroup({
    label: new FormControl<string>('123'),
    inputType: new FormControl<string>('number'),
  });
  isEditMode: boolean = false;

  selections: any[];

  constructor(private readonly store: Store) {
    this.newInput$ = this.store.select(NewInputState);
    this.formGroup = this.subFeatureForm;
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
