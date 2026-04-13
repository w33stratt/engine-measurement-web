import { createFeature, createReducer, on } from '@ngrx/store';
import { MeasurementFormDTO, ModuleDTO } from '../../../dto/measurement.dto';
import * as InformationAction from './information.action';

export interface InformationFeatureState {
  selectedSubFeature: MeasurementFormDTO;
  selectedModule: ModuleDTO;
}

const initialState: InformationFeatureState = {
  selectedSubFeature: null,
  selectedModule: null,
};

export const InformationFeature = createFeature({
  name: 'InformationFeature',
  reducer: createReducer(
    initialState,
    on(InformationAction.onSelectMeasurementForm, (state: InformationFeatureState, data: MeasurementFormDTO) => ({
      ...state,
      selectedSubFeature: data,
    })),
    on(InformationAction.onSelectModule, (state: InformationFeatureState, data: ModuleDTO) => ({
      ...state,
      selectedModule: data,
    })),
    on(InformationAction.setNullMeasurementForm, (state: InformationFeatureState) => ({
      ...state,
      selectedModule: null,
      selectedSubFeature: null,
    })),
  ),
});
