import { createAction, props } from "@ngrx/store";
import { SelectionDTO } from "../../sub-feature/dto/sub-feature.dto";
import { FeatureDTO } from "../dto/feature.dto";
import { FeatureActionType } from "./feature.action.type";

export const onRemoveFeature = createAction(
    FeatureActionType.REMOVE_FEATURE,
  );
  
  export const onLoadData = createAction(
    FeatureActionType.ADD_FEATURE,
    props<FeatureDTO>()
  );
  
  export const onSelectFeature = createAction(
    FeatureActionType.SELECTED_FEATURE,
    props<FeatureDTO>()
  );
  
  export const unselectedFeature = createAction(
    FeatureActionType.SELECTED_FEATURE
  );
  
  export const setSelectionsFeature = createAction(
    FeatureActionType.SELECTION_FEATURE,
    props<SelectionDTO>()
  );
  
  export const resetFeatureSelection = createAction(
    FeatureActionType.RESET_FEATURE_SELECTION
  );