import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HeroIconName } from 'ng-heroicon';
import { ButtonOption } from './enums/card.enum';

@Component({
  selector: 'app-card[title]',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})

export class CardComponent implements OnInit {
  
  @Input() buttonOption? : ButtonOption = null; 
  @Input() titleIcon?: HeroIconName = null;
  @Input() title: string = '';
  @Input() color: 'success' | 'primary' | 'error' | 'warning' | 'secondary' | 'white' | undefined = 'primary';
  @Output() buttonTrig = new EventEmitter();

  cssColorClass: string = 'bg-dbx-blue-500 text-white'
  
  ngOnInit(): void {
  }

  actionButton(){
    this.buttonTrig.emit()
  }

  getColor(): string {
    switch(this.color) {
      case 'primary': {
        return this.cssColorClass = 'bg-dbx-blue-500 text-white'
      }
      case 'error': {
        return this.cssColorClass = 'bg-dbx-error-500 text-white'
      }
      case 'success': {
        return this.cssColorClass = 'bg-dbx-green-500 text-white'
      }
      case 'warning': {
        return this.cssColorClass = 'pl-3 bg-dbx-warning-500 text-white'
      }
      case 'secondary': {
        return this.cssColorClass = 'bg-dbx-slate-500 text-dbx-neutral-800'
      }
      case 'white': {
        return this.cssColorClass = "text-slate-600"
      }
      default: {
        return this.cssColorClass = 'bg-dbx-blue-500 text-white'
      }
    }
  }

}
