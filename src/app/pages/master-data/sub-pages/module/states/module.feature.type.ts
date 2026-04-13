import { SelectionDTO } from "../../sub-feature/dto/sub-feature.dto";
import { ModuleDTO } from "../dto/module.dto";
import { createFeature, createReducer, on } from "@ngrx/store";
import * as ModuleAction from './module.action';

export interface ModuleFeatureState {
    selectedModule: ModuleDTO;
    moduleSelection: SelectionDTO[];
    modules: ModuleDTO[];
  }
  
  const initialState: ModuleFeatureState = {
    selectedModule: null,
    moduleSelection: [],
    modules: [],
  };
  
  export const ModuleFeature = createFeature({
    name: 'ModuleFeature',
    reducer: createReducer(
      initialState,
      on(ModuleAction.onLoadData, (state: ModuleFeatureState, data) => ({
        ...state,
        modules: [...state.modules, data],
      })),
      on(
        ModuleAction.onSelectModule,
        (state: ModuleFeatureState, data: ModuleDTO) => ({
          ...state,
          selectedModule: data,
        })
      ),
      on(
        ModuleAction.onSelectModule,
        (state: ModuleFeatureState) => ({
          ...state,
          selectedModule: null,
        })
      ),
      on(
        ModuleAction.onRemoveModule,
        (state: ModuleFeatureState) => ({
          ...state,
          modules: [],
        })
      ),
      on(
        ModuleAction.setSelectionsModule,
        (state: ModuleFeatureState, data: SelectionDTO) => ({
          ...state,
          moduleSelection: [...state.moduleSelection, data],
        })
      ),
      on(
        ModuleAction.resetModuleSelection,
        (state: ModuleFeatureState) => ({
          ...state,
          moduleSelection: [],
          selectedModule: null,
        })
      )
    ),
  });