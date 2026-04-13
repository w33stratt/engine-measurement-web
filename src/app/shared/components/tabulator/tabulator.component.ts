import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { LoggerService } from 'src/app/core/services/logger.service';
import { Tabulator, TabulatorFull } from 'tabulator-tables';

@Component({
  selector: 'app-tabulator',
  templateUrl: './tabulator.component.html',
  styleUrls: ['./tabulator.component.css'],
})
export class TabulatorComponent implements OnChanges, OnDestroy, OnInit {
  logger: LoggerService;

  @ViewChild('tabularGridWrapper', { static: true })
  wrapperDiv!: ElementRef<HTMLDivElement>;

  @Input()
  tableData: any | any[] = [];

  @Input()
  columnConfig: any[] = [];

  // @Input()
  // subColumnConfig: any[] = [];

  // @Input()
  // subSubColumnConfig: any[] = [];

  @Input()
  dateFormat: string = '';

  @Input()
  tableOptions: Tabulator.Options = {};

  @Input()
  tableLayout:
    | 'fitData'
    | 'fitColumns'
    | 'fitDataFill'
    | 'fitDataStretch'
    | 'fitDataTable'
    | undefined = 'fitColumns';

  @Input()
  height: string = ''; // default is to auto-adjust height with the grid contents.

  // These are for passing grid events back to the parent component.
  @Output()
  buildingTable = new EventEmitter<void>();

  @Output()
  builtTable = new EventEmitter<void>();

  @Output()
  loadingData = new EventEmitter<any[]>();

  @Output()
  loadedData = new EventEmitter<any[]>();

  @Output()
  cellChanged = new EventEmitter<Tabulator.CellComponent>();

  @Output()
  globalSearchChange: EventEmitter<string> = new EventEmitter<string>();

  @Output()
  selectedRowData = new EventEmitter<any[]>();

  @Input()
  public globalSearch: string = '';

  // private variables for keeping track of the table.
  private tableDiv = document.createElement('div'); // this is the div that will contain that tabulator-grid HTML.
  private tabulatorTable: any; // this will become a reference to the tabulator-grid object
  private gridClosing: boolean = false;
  public isSettingShow: boolean = false;
  public formGroup: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.logger = new LoggerService(TabulatorComponent.name);
    // Default the date format if it was not specified.
    this.dateFormat = this.dateFormat || 'DD MMM YYYY';
    this.formGroup = this.formBuilder.group({
      columnList: new FormArray([]),
    });
  }

  ngOnInit(): void {
    const _change: SimpleChanges = {
      tableOptions: {
        currentValue: this.tableOptions,
        previousValue: this.tableOptions,
        firstChange: true,
        isFirstChange: () => false,
      },
    };

    this.drawTable(_change);
  }

  // @HostListener('window:resize', ['$event'])
  // onWindowResize(event: any) {
  //   this.logger.log(event);
  //   this.drawTable(event);
  // }

  ngOnChanges(changes: SimpleChanges): void {
    // Configure the grid with whatever changes are made by the calling component.
    //  (this code also initialises the grid)
    this.addCheckboxes();
    this.drawTable(changes);
  }

  ngOnDestroy(): void {
    this.gridClosing = true;
    // Not sure if this is necessary - but remove all rows and columns from the grid.
    if (this.tabulatorTable) {
      this.tabulatorTable.setData([]);
      this.tabulatorTable.setColumns([]);
    }
  }

  onGlobalSearchEnter(val: any) {
    this.globalSearchChange.emit(this.globalSearch);
    this.logger.log(
      '🚀 ~ file: tabulator.component.ts ~ line 116 ~ TabulatorComponent ~ log ~ this.globalSearch',
      this.globalSearch
    );
    this.logger.log(val);
  }

  getFieldForSelection() {
    return this.columnConfig
      .filter((_col) => _col.field !== undefined)
      .map((field) => {
        return {
          key: field.field,
          value: field.title,
        };
      });
  }

  get columnsFormArray() {
    return this.formGroup.controls['columnList'] as FormArray;
  }

  addCheckboxes() {
    this.columnsFormArray.clear();
    this.columnConfig.forEach((value: any) => {
      this.columnsFormArray.push(new FormControl(true));
    });
  }

  onResetActiveColumns() {
    const _change: SimpleChanges = {
      activeColumns: {
        currentValue: this.columnConfig,
        previousValue: this.columnConfig,
        firstChange: true,
        isFirstChange: () => false,
      },
    };
    this.columnsFormArray.clear();
    this.columnConfig.forEach((value: any) => {
      this.columnsFormArray.push(new FormControl(true));
    });
    this.drawTable(_change);
  }

  onActiveColumnsSubmit() {
    const selectedColumns = this.formGroup.value.columnList
      .map((checked: any, i: number) =>
        checked ? this.columnConfig[i] : false
      )
      .filter((v: any) => v !== null);

    this.logger.log(selectedColumns);
    const _columns: Tabulator.ColumnDefinition[] = (
      selectedColumns as Tabulator.ColumnDefinition[]
    ).filter((value: boolean | Tabulator.ColumnDefinition) => value !== false);
    const _change: SimpleChanges = {
      activeColumns: {
        currentValue: _columns,
        previousValue: this.columnConfig,
        firstChange: true,
        isFirstChange: () => false,
      },
    };
    this.drawTable(_change);
  }

  onGroup(field: string) {
    const _options: Tabulator.Options = {
      ...this.tableOptions,
      groupBy: field,
    };

    const _change: SimpleChanges = {
      tableOptions: {
        currentValue: _options,
        previousValue: this.tableOptions,
        firstChange: true,
        isFirstChange: () => false,
      },
    };

    this.drawTable(_change);
  }

  // TODO: need pdf download feature
  public onDownloadClick() {
    (this.tabulatorTable as TabulatorFull).download(
      'xlsx',
      `report_project_${new Date()}.xlsx`,
      { sheetName: 'ProjectReport' }
    );
  }

  public onDownloadPdf() {
    (this.tabulatorTable as TabulatorFull).download('pdf', 'data.pdf', {
      orientation: 'landscape', //set page orientation to portrait
      autoTable: function (doc) {
        //doc - the jsPDF document object

        //add some text to the top left corner of the PDF
        doc.text('REPORT PROJECT', 1, 1);

        //return the autoTable config options object
        return {
          styles: {},
          horizontalPageBreak: true,
          horizontalPageBreakRepeat: 'title',
        };
      },
    });
  }

  private drawTable(changes: SimpleChanges): void {
    if (this.gridClosing || !this.columnConfig) {
      this.logger.log('gridClosing');
      return;
    }
    // Re-route date sorting and editing to local overrides.
    //  (allows Angular to decide how/when the moment library is in use)
    // this.fastForEach(this.columnConfig, colConfigEntry => {
    //   if (colConfigEntry.sorter == "date") {
    //     // colConfigEntry.sorter = this.dateSorter.bind(this);
    //     // colConfigEntry.editor = this.dateEditor.bind(this);
    //   }
    // });

    // create the table if necessary - update it if it exists already.
    if (!this.tabulatorTable) {
      // create the table with the given Angular parameters
      // for details about the Tabulator parameters - check http://tabulator.info/docs/4.2/options

      var expandEl = document.createElement('i');
      expandEl.classList.add('fas');
      expandEl.classList.add('fa-plus-square');

      // OK
      if (changes['tableOptions'].currentValue.paginationMode === 'local') {
        console.log('local pagination');
        this.tableOptions['data'] = this.tableData;
      }

      this.tabulatorTable = new TabulatorFull(this.tableDiv, {
        ...this.tableOptions,

        // data: this.tableData || [],
        pagination: true,
        reactiveData: true, // enable data reactivity - means that array content changes get reflected by the grid (without Angular having to worry)
        columns: this.columnConfig,
        height: this.height,
        movableColumns: true,
        placeholder: 'No Data Set',
      });
      // End of OK

      // Capture some of the events and pass them back to the declaring code.
      // http://tabulator.info/docs/5.0/events
      this.logger.log('tabledata' + this.tableData);
      this.logger.log('columnconfig' + this.columnConfig);

      const _table = this.tabulatorTable as TabulatorFull;
      _table.on('tableBuilding', this.tableBuilding.bind(this));
      _table.on('tableBuilt', this.tableBuilt.bind(this));
      _table.on('cellEdited', this.cellEdited.bind(this));
      _table.on('dataLoading', this.dataLoading.bind(this));
      _table.on('dataLoaded', this.dataLoaded.bind(this));
      _table.on('rowSelected', this.rowSelected.bind(this));
      _table.on('rowDeselected', this.rowDeselected.bind(this));
      this.wrapperDiv.nativeElement.appendChild(this.tableDiv);
    } else {
      // Check what changed, and only update that stuff
      if (changes['columnConfig']) {
        this.tabulatorTable.setColumns(this.columnConfig);
        this.logger.log('columnconfigif');
      }
      if (changes['activeColumns']) {
        this.tabulatorTable.setColumns(changes['activeColumns'].currentValue);
        this.logger.log('activecolumnif');
      }
      if (changes['tableData']) {
        (this.tabulatorTable as TabulatorFull).setData(this.tableData, {});
        this.logger.log('tabledataif');
      }
      if (changes['tableOptions']) {
        const _table = this.tabulatorTable as TabulatorFull;
        const _changes = changes['tableOptions'];
        this.logger.log('tableoptionif');

        if (_changes.currentValue['groupBy'] !== undefined) {
          _table.setGroupBy(changes['tableOptions'].currentValue.groupBy);
          this.logger.log('groupby');
        }
      }

      (this.tabulatorTable as TabulatorFull).on('columnMoved', (col, cols) =>
        console.log('Moved', col.getField(), cols)
      );
    }
  }

  //////////////////////////////////////////////////////////////////
  // Passing grid events to the component that has the grid: Begin
  private tableBuilding() {
    this.buildingTable.emit();
  }

  private tableBuilt() {
    this.builtTable.emit();
  }

  private cellEdited(cell: Tabulator.CellComponent) {
    //cell - cell
    this.cellChanged.emit(cell);
  }

  private dataLoading(data: any[]) {
    //data - the data loading into the table
    this.loadingData.emit(data);
  }

  private dataLoaded(data: any[]) {
    //data - the data loading into the table
    this.loadedData.emit(data);
  }

  static _data: any[] = [];
  private rowSelected(data: Tabulator.RowComponent) {
    TabulatorComponent._data.push(data.getData());
    this.selectedRowData.emit(TabulatorComponent._data);
  }

  private rowDeselected(data: Tabulator.RowComponent) {
    if (TabulatorComponent._data.length !== 0) {
      TabulatorComponent._data = [];
    }
    this.selectedRowData.emit(TabulatorComponent._data);
  }

  // Passing grid events to the component that has the grid: End
  //////////////////////////////////////////////////////////////////

  //////////////////////////////////////////////////////////////////
  // Date Handling: Begin
  // private dateSorter(a: any, b: any,
  //   aRow: Tabulator.RowComponent, bRow: Tabulator.RowComponent, column: Tabulator.ColumnComponent,
  //    dir: any, sorterParams: any) {
  //   //a, b - the two values being compared
  //   //aRow, bRow - the row components for the values being compared (useful if you need to access additional fields in the row data for the sort)
  //   //column - the column component for the column being sorted
  //   //dir - the direction of the sort ("asc" or "desc")
  //   //sorterParams - sorterParams object from column definition array
  //   // var date1 = moment(a, this.dateFormat);
  //   // var date2 = moment(b, this.dateFormat);
  //   // return date1.diff(date2, "seconds"); // return the difference between the two dates
  // }

  // private dateEditor(cell: Tabulator.CellComponent, onRendered: Function, success: Function, cancel: Function) {
  //   //cell - the cell component for the editable cell
  //   //onRendered - function to call when the editor has been rendered
  //   //success - function to call to pass the successfuly updated value to Tabulator
  //   //cancel - function to call to abort the edit and return to a normal cell

  //   //create and style input
  //   var expectedDataFormat = this.dateFormat;
  //   var cellValue = null; moment(cell.getValue(), expectedDataFormat).format("YYYY-MM-DD");
  //   var input = document.createElement("input");

  //   input.setAttribute("type", "date");

  //   input.style.padding = "4px";
  //   input.style.width = "100%";
  //   input.style.boxSizing = "border-box";

  //   input.value = cellValue;

  //   onRendered(function () {
  //     input.focus();
  //     input.style.height = "100%";
  //   });

  //   function onChange() {
  //     if (input.value != cellValue) {
  //       var successValue = moment(input.value, "YYYY-MM-DD").format(expectedDataFormat);
  //       success(successValue);
  //     } else {
  //       cancel();
  //     }
  //   }

  //   //submit new value on blur or change
  //   input.addEventListener("blur", onChange);

  //   //submit new value on enter
  //   input.addEventListener("keydown", function (e) {
  //     if (e.keyCode == 13) {
  //       onChange();
  //     }

  //     if (e.keyCode == 27) {
  //       cancel();
  //     }
  //   });

  //   return input;
  // }
  // Date Handling: End
  //////////////////////////////////////////////////////////////////

  // Generic logic - this could be moved to a common library if you want.
  // foreach using the fastest iterator in Javascript (the while loop)
  private fastForEach<T>(
    inArr: T[],
    execFunc: (element: T, i: number) => void
  ): void {
    let i = 0;
    while (i < inArr.length) {
      execFunc(inArr[i], i);
      i++;
    }
  }
}
