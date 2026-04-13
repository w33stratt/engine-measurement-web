import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { SubFeatureDTO } from './measurement.dto';

export interface MeasurementFormDTO {
  measurementName: FormControl<string>;
  inductionDate: FormControl<string>;
}

export interface MeasurementFormBuilderDTO extends MeasurementFormDTO {
  engine: FormGroup<EngineFormDTO>;
  engineSerialNumber: FormControl<string>;
  modules: FormArray<FormGroup<ModuleFormDTO>>;
}

export interface EngineFormDTO {
  name: FormControl<string>;
}

export interface ModuleFormDTO {
  code: FormControl<string>;
  name: FormControl<string>;
  features: FormArray<FormGroup<FeatureFormDTO>>;
}

export interface FeatureFormDTO {
  name: FormControl<string>;
  subFeatures: FormArray<FormGroup<SubFeatureFormDTO>>;
}

export interface SearchFeatureDTO {
  engineType: string;
  name: string;
  subFeatures: SubFeatureDTO[];
}

export interface SubFeatureFormDTO {
  uniqueId?: FormControl<string>;
  placeholder?: FormControl<string>;
  label: FormControl<string>;
  inputType: FormControl<string>;
  description?: FormControl<string>;
  properties?: FormGroup<PropertyFormDTO>;
  selections?: FormArray<FormGroup<SelectionFormDTO>>;
  value?: FormControl;
  data?: null;
}

export interface PropertyFormDTO {
  min: FormControl<number | string>;
  max: FormControl<number | string>;
}

export interface SelectionFormDTO {
  id: FormControl<string>;
  name: FormControl<string>;
}
