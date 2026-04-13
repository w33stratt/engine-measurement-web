import { createFeature, createReducer, on } from '@ngrx/store';
import { SubFeatureDTO } from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';
import * as NewInputAction from './new-input.action';


export interface NewInputFeatureState {
  selectedSubFeature: SubFeatureDTO;
  subFeatures: SubFeatureDTO[];
}

const initialState: NewInputFeatureState = {
  selectedSubFeature: null,
  subFeatures: [],
};

export const NewInputFeature = createFeature({
  name: 'NewInputFeature',
  reducer: createReducer(
    initialState,
    on(NewInputAction.onLoadData, (state: NewInputFeatureState, data) => ({
      ...state,
      subFeatures: [...state.subFeatures, data],
    })),
    on(NewInputAction.onRemoveSubFeature, (state: NewInputFeatureState, data: SubFeatureDTO) => ({
      ...state,
      subFeatures: state.subFeatures.filter(f => f.uniqueId != data.uniqueId),
    })),
    on(NewInputAction.onSelectNewInput, (state: NewInputFeatureState, data: SubFeatureDTO) => ({
      ...state,
      selectedSubFeature: data,
    })),
    on(NewInputAction.onSelectNewInput, (state: NewInputFeatureState) => ({
      ...state,
      selectedSubFeature: null,
    })),
  ),
});
