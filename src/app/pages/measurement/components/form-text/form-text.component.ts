import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import {
  SubFeatureDTO,
  UpdateTextSubFeatureDTO,
} from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';
import * as NewInputAction from '../../../master-data/sub-pages/new-input/states/new-input.action';
import { NewInputFeatureState } from '../../../master-data/sub-pages/new-input/states/new-input.feature';
import { NewInputState } from '../../../master-data/sub-pages/new-input/states/new-input.selector';

@Component({
  selector: 'app-form-text',
  templateUrl: './form-text.component.html',
  styleUrls: ['./form-text.component.css'],
})
export class FormTextComponent implements OnInit {
  @Input() subFeatureForm: SubFeatureDTO;
  @Input() index: number;

  newInput$: Observable<NewInputFeatureState>;
  formGroup: FormGroup<UpdateTextSubFeatureDTO> = new FormGroup({
    label: new FormControl<string>(''),
  });
  isEditMode: boolean = false;

  selections: any[];

  constructor(private readonly store: Store) {
    this.newInput$ = this.store.select(NewInputState);
  }

  onTagsChanged(event$: any): void {
    console.log('Event', event$);
  }

  ngOnInit(): void {
    this.newInput$.subscribe((s) => {
      console.log(s);
    });
  }

  enableEditMode(): void {
    this.isEditMode = true;
    this.store.dispatch(NewInputAction.onSelectNewInput(this.subFeatureForm));
  }

  disableEditMode(): void {
    this.isEditMode = false;
    this.store.dispatch(NewInputAction.unselectedSubFeature());
  }

  @Confirmable()
  saveSubFeature(): void {
    this.isEditMode = false;
  }
}
