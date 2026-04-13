import { HeroIconName } from "ng-heroicon";

export interface FormInputDTO {
  type: 'dropdown' | 'boolean' | 'number' | 'text' | 'date' | 'datetime';
  icon: HeroIconName;
}