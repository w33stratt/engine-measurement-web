import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css'],
})
export class InputComponent implements OnInit {
  // input setting
  @Input() inputId: string = '';
  @Input() style: string = '';
  @Input() oninput: any;
  @Input() description: string = '';
  @Input() tooltip: string = '';
  @Input() control = new FormControl();
  @Input() label: string = '';
  @Input() isDisabled: boolean = false;
  @Input() placeholder: string = '';
  @Input() inputType: 'text' | 'number' | 'date' | 'datetime' | 'checkbox' =
    'text';
  @Output() valueEmitted: EventEmitter<string> = new EventEmitter<string>();
  @Output() focusEmitted: EventEmitter<void> = new EventEmitter<void>();

  // End of input setting

  // error message
  errorMessage: Record<string, string> = {
    required: 'The field is required',
    email: 'The e-mail is invalid',
    max: 'The input is exceeding maximum limit',
    min: 'The input is below minimum limit',
    pattern: 'The input is invalid',
  };
  // End of error message

  ngOnInit(): void {}

  emitValue(value) {
    this.valueEmitted.emit(value);
  }

  emitFocus(value) {
    this.focusEmitted.emit(value);
  }
}
