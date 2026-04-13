import { createFeatureSelector } from '@ngrx/store';
import { EngineTypeFeature, EngineTypeFeatureState } from './engine-type.feature';

export const EngineTypeState = createFeatureSelector<EngineTypeFeatureState>(
  EngineTypeFeature.name
);
