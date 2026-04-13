import { createAction, props } from '@ngrx/store';
import { SelectionDTO } from '../../sub-feature/dto/sub-feature.dto';
import { EngineTypeDTO } from '../dto/engine-type.dto';
import { EngineTypeActionType } from './engine-type.action.type';

export const onRemoveEngineType = createAction(
  EngineTypeActionType.REMOVE_ENGINE_TYPE,
);

export const onLoadData = createAction(
  EngineTypeActionType.ADD_ENGINE_TYPE,
  props<EngineTypeDTO>()
);

export const onSelectEngineType = createAction(
  EngineTypeActionType.SELECTED_ENGINE_TYPE,
  props<EngineTypeDTO>()
);

export const unselectedEngineType = createAction(
  EngineTypeActionType.SELECTED_ENGINE_TYPE
);

export const setSelectionsEngineType = createAction(
  EngineTypeActionType.SELECTION_ENGINE_TYPE,
  props<SelectionDTO>()
);

export const resetEngineTypeSelection = createAction(
  EngineTypeActionType.RESET_ENGINE_TYPE_SELECTION
);

