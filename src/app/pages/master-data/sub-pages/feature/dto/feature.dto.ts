import { SelectedMeasurementFormInterface } from "../../engine-type/dto/selected-engine-type.dto";
import { SubFeatureDTO } from "../../sub-feature/dto/sub-feature.dto";

export interface FeatureDTO {
  uniqueId:    string;
  name:        string;
  subFeatures: SubFeatureDTO[];
}

export interface UpdateFeatureDTO extends SelectedMeasurementFormInterface {}

export interface InsertFeatureDTO {
  // uniqueId:     string;
  // serialNumber: string;
  // existing: boolean;
  name: string;
  createdBy: string;
}