import { createAction, props } from "@ngrx/store";
import { ModuleDTO } from "../dto/module.dto";
import { ModuleActionType } from "./module.action.type";
import { SelectionDTO } from "../../sub-feature/dto/sub-feature.dto";

export const onRemoveModule = createAction(
    ModuleActionType.REMOVE_MODULE,
  );
  
  export const onLoadData = createAction(
    ModuleActionType.ADD_MODULE,
    props<ModuleDTO>()
  );
  
  export const onSelectModule = createAction(
    ModuleActionType.SELECTED_MODULE,
    props<ModuleDTO>()
  );
  
  export const unselectedModule = createAction(
    ModuleActionType.SELECTED_MODULE
  );
  
  export const setSelectionsModule = createAction(
    ModuleActionType.SELECTION_MODULE,
    props<SelectionDTO>()
  );
  
  export const resetModuleSelection = createAction(
    ModuleActionType.RESET_MODULE_SELECTION
  );