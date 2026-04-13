import { createFeatureSelector } from "@ngrx/store";
import { ModuleFeature, ModuleFeatureState } from "./module.feature.type";

export const ModuleState = createFeatureSelector<ModuleFeatureState>(
    ModuleFeature.name
  );