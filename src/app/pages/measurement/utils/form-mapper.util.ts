import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import {
  EngineFormDTO,
  FeatureFormDTO,
  MeasurementFormBuilderDTO,
  ModuleFormDTO,
  PropertyFormDTO,
  SelectionFormDTO,
  SubFeatureFormDTO,
} from '../dto/measurement-form.dto';
import { MeasurementFormDTO } from '../dto/measurement.dto';

function FormMapperUtil(
  source: MeasurementFormDTO,
  isNew?: boolean
): MeasurementFormBuilderDTO {
  const destTemp: MeasurementFormBuilderDTO = {
    engine: new FormGroup<EngineFormDTO>({
      name: new FormControl<string>(source.engine.name),
    }),
    modules: new FormArray<FormGroup<ModuleFormDTO>>([]),
    measurementName: new FormControl<string>(source.measurementName),
    inductionDate: new FormControl<string>(source.inductionDate),
    engineSerialNumber: new FormControl<string>(source.engineSerialNumber),
  };

  source.modules.forEach((module) => {
    const tempModule: FormGroup<ModuleFormDTO> = new FormGroup<ModuleFormDTO>({
      code: new FormControl<string>(module.code),
      name: new FormControl<string>(module.name),
      features: new FormArray<FormGroup<FeatureFormDTO>>([]),
    });

    module.features.forEach((feature) => {
      const tempFeature: FormGroup<FeatureFormDTO> =
        new FormGroup<FeatureFormDTO>({
          name: new FormControl<string>(feature.name),
          subFeatures: new FormArray<FormGroup<SubFeatureFormDTO>>([]),
        });

      feature.subFeatures.forEach((subFeature) => {
        const tempSubFeature: FormGroup<SubFeatureFormDTO> =
          new FormGroup<SubFeatureFormDTO>({
            uniqueId: new FormControl<string>(subFeature.uniqueId),
            label: new FormControl<string>(subFeature.label),
            inputType: new FormControl<string>(subFeature.inputType),
            value: new FormControl<string | number | boolean>(
              isNew ? null : subFeature.value,
              subFeature.inputType == 'number' && subFeature.properties != null
                ? [
                    Validators.pattern('^[a-zA-Z0-9]*[.]{0,1}[a-zA-Z0-9]*$'),
                    Validators.min(subFeature.properties.min),
                    Validators.max(subFeature.properties.max),
                  ]
                : []
            ),
          });

        if (subFeature.properties) {
          tempSubFeature.controls.properties = new FormGroup<PropertyFormDTO>({
            min: new FormControl<number>(subFeature.properties.min),
            max: new FormControl<number>(subFeature.properties.max),
          });
        }

        if (subFeature.selections) {
          tempSubFeature.controls.selections = new FormArray<
            FormGroup<SelectionFormDTO>
          >([]);

          subFeature.selections.forEach((selection) => {
            const tempSelection: FormGroup<SelectionFormDTO> =
              new FormGroup<SelectionFormDTO>({
                id: new FormControl<string>(selection.id),
                name: new FormControl<string>(selection.name),
              });

            tempSubFeature.controls.selections.push(tempSelection);
          });
        }

        tempFeature.controls.subFeatures.push(tempSubFeature);
      });

      tempModule.controls.features.push(tempFeature);
    });

    destTemp.modules.push(tempModule);
  });

  return destTemp;
}

export { FormMapperUtil };
