import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-value[label][value]',
  templateUrl: './form-value.component.html',
  styleUrls: ['./form-value.component.css']
})
export class FormValueComponent {
  @Input() label: string;
  @Input() value: string | number| boolean;
}
