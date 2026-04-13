import { createFeatureSelector } from "@ngrx/store";
import { FeatureFeature, FeatureFeatureState } from "./feature.feature.type";

export const FeatureState = createFeatureSelector<FeatureFeatureState>(
    FeatureFeature.name
  );
  