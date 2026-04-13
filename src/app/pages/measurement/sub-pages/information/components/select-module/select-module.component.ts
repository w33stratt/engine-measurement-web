import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModuleDTO } from 'src/app/pages/measurement/dto/measurement.dto';

@Component({
  selector: 'app-select-module[modules]',
  templateUrl: './select-module.component.html',
  styleUrls: ['./select-module.component.css']
})
export class SelectModuleComponent {

  @Output() selectedModule = new EventEmitter<ModuleDTO>();
  @Input() modules: ModuleDTO[] = [];
  @Input() activeModule: ModuleDTO;

  selected(selectedModule : ModuleDTO){
    this.selectedModule.emit(selectedModule)
    // console.log("selected Module", selectedModule)
  }

  onSelect(module: ModuleDTO): void {
    console.log("Selected Module", module);
    this.activeModule = module;
    this.selectedModule.emit(module);
  }
}
