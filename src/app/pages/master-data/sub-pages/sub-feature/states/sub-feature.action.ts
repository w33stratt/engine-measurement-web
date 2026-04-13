import { createAction, props } from "@ngrx/store";
import { SubFeatureActionType } from "./sub-feature.action.type";
import { SelectionDTO, SubFeatureDTO } from "../dto/sub-feature.dto";

export const onRemoveSubFeature = createAction(
    SubFeatureActionType.REMOVE_SUB_FEATURE,
  );
  
  export const onLoadData = createAction(
    SubFeatureActionType.ADD_SUB_FEATURE,
    props<SubFeatureDTO>()
  );
  
  export const onSelectSubFeature = createAction(
    SubFeatureActionType.SELECTED_SUB_FEATURE,
    props<SubFeatureDTO>()
  );
  
  export const unselectedSubFeature = createAction(
    SubFeatureActionType.SELECTED_SUB_FEATURE
  );
  
  export const setSelectionsSubFeature = createAction(
    SubFeatureActionType.SELECTION_SUB_FEATURE,
    props<SelectionDTO>()
  );
  
  export const resetSubFeatureSelection = createAction(
    SubFeatureActionType.RESET_SUB_FEATURE_SELECTION
  );