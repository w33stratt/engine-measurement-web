import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SelectionDTO } from 'src/app/pages/master-data/sub-pages/sub-feature/dto/sub-feature.dto';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.css'],
})
export class DropdownComponent {
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() isDisabled: boolean = false;
  @Input() control = new FormControl();
  @Input() dropdowns: SelectionDTO[] = [];
  @Output() selectedDropdown = new EventEmitter<SelectionDTO>();

  selectedTitle?: SelectionDTO;
  selected: SelectionDTO;

  onSelect(title: any): void {
    this.selectedDropdown.emit(this.selected);
  }
}
