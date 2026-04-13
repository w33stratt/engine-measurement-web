import { createFeatureSelector } from '@ngrx/store';
import { InformationFeature, InformationFeatureState } from './information.feature';

export const InformationState = createFeatureSelector<InformationFeatureState>(
  InformationFeature.name
);
