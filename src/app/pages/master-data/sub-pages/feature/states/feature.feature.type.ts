import { createFeature, createReducer, on } from "@ngrx/store";
import { SelectionDTO } from "../../sub-feature/dto/sub-feature.dto";
import { FeatureDTO } from "../dto/feature.dto";
import * as FeatureAction from './feature.action';

export interface FeatureFeatureState {
    selectedFeature: FeatureDTO;
    featureSelection: SelectionDTO[];
    features: FeatureDTO[];
  }
  
  const initialState: FeatureFeatureState = {
    selectedFeature: null,
    featureSelection: [],
    features: [],
  };
  
  export const FeatureFeature = createFeature({
    name: 'FeatureFeature',
    reducer: createReducer(
      initialState,
      on(FeatureAction.onLoadData, (state: FeatureFeatureState, data) => ({
        ...state,
        features: [...state.features, data],
      })),
      on(
        FeatureAction.onSelectFeature,
        (state: FeatureFeatureState, data: FeatureDTO) => ({
          ...state,
          selectedFeature: data,
        })
      ),
      on(
        FeatureAction.onSelectFeature,
        (state: FeatureFeatureState) => ({
          ...state,
          selectedFeature: null,
        })
      ),
      on(
        FeatureAction.onRemoveFeature,
        (state: FeatureFeatureState) => ({
          ...state,
          features: [],
        })
      ),
      on(
        FeatureAction.setSelectionsFeature,
        (state: FeatureFeatureState, data: SelectionDTO) => ({
          ...state,
          featureSelection: [...state.featureSelection, data],
        })
      ),
      on(
        FeatureAction.resetFeatureSelection,
        (state: FeatureFeatureState) => ({
          ...state,
          featureSelection: [],
          selectedFeature: null,
        })
      )
    ),
  });