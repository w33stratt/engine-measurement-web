import { Directive, ElementRef, HostListener } from '@angular/core';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[inputWithComma]',
})
export class NumberCommaDirective {
  private subscription: Subscription;

  constructor(private element: ElementRef) {}

  @HostListener('input') inputChange() {
    this.element.nativeElement.value = this.element.nativeElement.value
      .replace(/[^0-9\.]/g, '')
      // Replace extra dots
      .replace('.', '%FD%')
      .replace(/\./g, '')
      .replace('%FD%', '.');
  }
}
