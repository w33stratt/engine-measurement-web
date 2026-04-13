import { Component, Input, OnInit } from '@angular/core';
import { HeroIconName } from 'ng-heroicon';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css']
})
export class AlertComponent implements OnInit{
  
  @Input() color: 'primary' | 'secondary' | 'warning' | 'error' | 'success' | undefined = 'primary';
  @Input() title: string = 'Caution!';
  @Input() description: string = 'Please read all Instructions!';
  @Input() icon: HeroIconName = 'information-circle'
  @Input() isCloseAble: boolean = false;
  divColor: string = 'bg-dbx-warning-200 text-dbx-warning-600';
  iconColor: string = 'text-dbx-warning-600';
  isShow: boolean = true;
  
  ngOnInit(): void {
    this.setColor();
  }

  setColor(): void {
    switch(this.color) {
      case 'primary': {
        this.divColor = "bg-dbx-blue-200 text-dbx-blue-600";
        this.iconColor = "text-dbx-blue-600";
        break;
      }
      case 'secondary': {
        this.divColor = "bg-dbx-neutral-200 text-dbx-neutral-600";
        this.iconColor = "text-dbx-neutral-600";
        break;
      }
      case 'warning': {
        this.divColor = "bg-dbx-warning-200 text-dbx-warning-600";
        this.iconColor = "text-dbx-warning-600";
        break;
      }
      case 'error': {
        this.divColor = "bg-dbx-error-200 text-dbx-error-600";
        this.iconColor = "text-dbx-error-600";
        break;
      }
      case 'success': {
        this.divColor = "bg-dbx-green-200 text-dbx-green-600";
        this.iconColor = "text-dbx-green-600";
        break;
      }
      default: {
        this.divColor = "bg-dbx-blue-200 text-dbx-blue-600";
        this.iconColor = "text-dbx-blue-600";
        break;
      }
    }
  }

  hideAlert(): void {
    this.isShow = false;
  }

}
