import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-personnel-chip',
  templateUrl: './personnel-chip.component.html',
  styleUrls: ['./personnel-chip.component.scss']
})
export class PersonnelChipComponent implements OnInit {

  @Input() Size: string
  @Input() backgroundColor: string;
  @Input() textColor: string = "dbx-neutral-800";
  @Input() bgRound: string = "full"
  @Input() picRound: string = "full";
  @Input() picSize: string = "";
  @Input() textCostumStyle?: string;
  @Input() picCostumStyle?: string;
  @Input() bgCostumStyle?: string;
  @Input() personnelNumber:number = 582278;
  @Input() personnelName:string = "Alfonso de Alberquerque"
  @Input() customText:string


  picStyle: string = "";
  textStyle: string = "";

  constructor() { }

  ngOnInit(): void {
    this.sizeStyle();
  }

  sizeStyle(): void{
    switch(this.Size){
      case 'lg':{
        this.picStyle = " w-20 h-20 mr-4 "
        this.textStyle = "text-sm pb-1 font-jakarta"
        break
      }
      case 'xl':{
        this.picStyle = " w-24 h-24 mr-4 "
        this.textStyle = "text-base font-jakarta"
        break
      }
      case 'custom':{
        this.picStyle = ""
        this.textStyle = ""
        break
      }
      default: {
        this.picStyle = " w-12 h-12 mr-4 "
        this.textStyle = "text-xs font-jakarta"
        
      }
    }
  }

}
