import { createFeatureSelector } from "@ngrx/store";
import { SubFeatureFeature, SubFeatureFeatureState } from "./sub-feature.feature.type";

export const SubFeatureState = createFeatureSelector<SubFeatureFeatureState>(
    SubFeatureFeature.name
  );