import { createAction, props } from '@ngrx/store';
import { MeasurementFormDTO, ModuleDTO } from '../../../dto/measurement.dto';
import { InformationActionType } from './information.action.type';

export const onSelectMeasurementForm = createAction(
  InformationActionType.SELECTED_MEASUREMENT_FORM,
  props<MeasurementFormDTO>()
);

export const onSelectModule = createAction(
  InformationActionType.SELECTED_MODULE,
  props<ModuleDTO>()
);

export const setNullMeasurementForm = createAction(
  InformationActionType.SET_NULL_MEASUREMENT_FORM,
);