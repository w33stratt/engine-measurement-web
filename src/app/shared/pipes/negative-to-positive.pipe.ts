import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'negativeToPositive'
})
export class NegativeToPositivePipe implements PipeTransform {

  transform(value: number): number {
    return Math.abs(value);
  }

}
