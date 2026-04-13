import { SelectedMeasurementFormInterface } from "../../engine-type/dto/selected-engine-type.dto";
import { FeatureDTO } from "../../feature/dto/feature.dto";

export interface ModuleDTO {
  uniqueId: string;
  code:     string;
  name:     string;
  features: FeatureDTO[];
}

export interface UpdateModuleDTO extends SelectedMeasurementFormInterface {}

export interface InsertModuleDTO {
  // uniqueId:     string;
  // serialNumber: string;
  // existing: boolean;
  name: string;
  createdBy: string;
}