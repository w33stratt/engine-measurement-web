import { createFeature, createReducer, on } from "@ngrx/store";
import { SelectionDTO, SubFeatureDTO } from "../dto/sub-feature.dto";
import * as SubFeatureAction from './sub-feature.action';

export interface SubFeatureFeatureState {
    selectedSubFeature: SubFeatureDTO;
    subFeatureSelection: SelectionDTO[];
    subFeatures: SubFeatureDTO[];
  }
  
  const initialState: SubFeatureFeatureState = {
    selectedSubFeature: null,
    subFeatureSelection: [],
    subFeatures: [],
  };
  
  export const SubFeatureFeature = createFeature({
    name: 'SubFeatureFeature',
    reducer: createReducer(
      initialState,
      on(SubFeatureAction.onLoadData, (state: SubFeatureFeatureState, data) => ({
        ...state,
        subFeatures: [...state.subFeatures, data],
      })),
      on(
        SubFeatureAction.onSelectSubFeature,
        (state: SubFeatureFeatureState, data: SubFeatureDTO) => ({
          ...state,
          selectedSubFeature: data,
        })
      ),
      on(
        SubFeatureAction.onSelectSubFeature,
        (state: SubFeatureFeatureState) => ({
          ...state,
          selectedSubFeature: null,
        })
      ),
      on(
        SubFeatureAction.onRemoveSubFeature,
        (state: SubFeatureFeatureState) => ({
          ...state,
          subFeatures: [],
        })
      ),
      on(
        SubFeatureAction.setSelectionsSubFeature,
        (state: SubFeatureFeatureState, data: SelectionDTO) => ({
          ...state,
          subFeatureSelection: [...state.subFeatureSelection, data],
        })
      ),
      on(
        SubFeatureAction.resetSubFeatureSelection,
        (state: SubFeatureFeatureState) => ({
          ...state,
          subFeatureSelection: [],
          selectedSubFeature: null,
        })
      )
    ),
  });