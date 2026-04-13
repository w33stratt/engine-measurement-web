import { createFeatureSelector } from '@ngrx/store';
import { NewInputFeature, NewInputFeatureState } from './new-input.feature';

export const NewInputState = createFeatureSelector<NewInputFeatureState>(
  NewInputFeature.name
);
