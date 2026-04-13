import { createFeature, createReducer, on } from '@ngrx/store';
import { SelectionDTO } from '../../sub-feature/dto/sub-feature.dto';
import { EngineTypeDTO } from '../dto/engine-type.dto';
import * as EngineTypeAction from './engine-type.action';

export interface EngineTypeFeatureState {
  selectedEngineType: EngineTypeDTO;
  engineTypeSelection: SelectionDTO[];
  engineTypes: EngineTypeDTO[];
}

const initialState: EngineTypeFeatureState = {
  selectedEngineType: null,
  engineTypeSelection: [],
  engineTypes: [],
};

export const EngineTypeFeature = createFeature({
  name: 'EngineTypeFeature',
  reducer: createReducer(
    initialState,
    on(EngineTypeAction.onLoadData, (state: EngineTypeFeatureState, data) => ({
      ...state,
      engineTypes: [...state.engineTypes, data],
    })),
    on(
      EngineTypeAction.onSelectEngineType,
      (state: EngineTypeFeatureState, data: EngineTypeDTO) => ({
        ...state,
        selectedEngineType: data,
      })
    ),
    on(
      EngineTypeAction.onSelectEngineType,
      (state: EngineTypeFeatureState) => ({
        ...state,
        selectedEngineType: null,
      })
    ),
    on(
      EngineTypeAction.onRemoveEngineType,
      (state: EngineTypeFeatureState) => ({
        ...state,
        engineTypes: [],
      })
    ),
    on(
      EngineTypeAction.setSelectionsEngineType,
      (state: EngineTypeFeatureState, data: SelectionDTO) => ({
        ...state,
        engineTypeSelection: [...state.engineTypeSelection, data],
      })
    ),
    on(
      EngineTypeAction.resetEngineTypeSelection,
      (state: EngineTypeFeatureState) => ({
        ...state,
        engineTypeSelection: [],
        selectedEngineType: null,
      })
    )
  ),
});
