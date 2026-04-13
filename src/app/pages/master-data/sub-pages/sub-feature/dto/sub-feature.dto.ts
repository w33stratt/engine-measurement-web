import { FormControl, FormGroup } from '@angular/forms';
import { FormGroupOf } from 'src/app/core/dto/form-group-of.dto';

export interface SubFeatureDTO {
  uniqueId?: string;
  label: string;
  inputType: string;
  description?: string;
  properties: PropertiesDTO | null;
  selections?: SelectionDTO[];
  value: any;
  data?: null;
}

export interface UpdateDropdownSubFeatureDTO {
  label: FormControl<string>;
  selections: FormControl<SelectionDTO[]>;
}

export interface UpdateNumberSubFeatureDTO {
  label: FormControl<string>;
  properties: FormGroup<FormGroupOf<PropertiesDTO>>;
}

export interface UpdateTextSubFeatureDTO {
  label: FormControl<string>;
}

export interface UpdateDropdownSubFeatureDTO {
  label: FormControl<string>;
  selections: FormControl<SelectionDTO[]>;
}

export interface UpdateBooleanSubFeatureDTO {
  label: FormControl<string>;
}

export interface PropertiesDTO {
  min: number;
  max: number;
}

export interface SelectionDTO {
  id: string;
  name: string;
}
