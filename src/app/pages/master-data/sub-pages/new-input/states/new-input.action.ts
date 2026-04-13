import { createAction, props } from '@ngrx/store';
import { SubFeatureDTO } from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';
import { NewInputActionType } from './new-input.action.type';

export const onRemoveSubFeature = createAction(
  NewInputActionType.REMOVE_SUB_FEATURE,
  props<SubFeatureDTO>()
);

export const onLoadData = createAction(
  NewInputActionType.ADD_SUB_FEATURE,
  props<SubFeatureDTO>()
);

export const onSelectNewInput = createAction(
  NewInputActionType.SELECTED_SUB_FEATURE,
  props<SubFeatureDTO>()
);

export const unselectedSubFeature = createAction(
  NewInputActionType.SELECTED_SUB_FEATURE
);