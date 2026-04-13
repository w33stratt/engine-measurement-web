export interface MeasurementDTO {
  _id: string;
  uniqueId: string;
  measurementName: string;
  inductionDate: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MeasurementFormDTO extends MeasurementDTO {
  engine: EngineDTO;
  engineSerialNumber: string;
  modules: ModuleDTO[];
}

export interface EngineDTO {
  _id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ModuleDTO {
  code: string;
  name: string;
  features: FeatureDTO[];
}

export interface FeatureDTO {
  name: string;
  subFeatures: SubFeatureDTO[];
}

export interface SubFeatureDTO {
  uniqueId: string;
  label: string;
  inputType: string;
  description?: string;
  properties: PropertyDTO | null;
  selections?: Selection[];
  value: null;
  data?: null;
}

export interface PropertyDTO {
  min: number;
  max: number;
}

export interface Selection {
  id: string;
  name: string;
}
