import { HeroIconName } from "ng-heroicon";

export type CardColor = 'success' | 'primary' | 'error' | 'warning' | 'secondary' | 'white';
export type roundSize = 'small' | 'medium' | 'large' | 'extra' | 'full' | 'extra-large' | undefined

export interface ButtonOption {
    icon : HeroIconName;
    round: roundSize;
    targetModal: string;
    titleButton: string;
}