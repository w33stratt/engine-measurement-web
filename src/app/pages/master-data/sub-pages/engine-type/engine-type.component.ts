import * as uuid from 'uuid';

import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Store } from '@ngrx/store';
import { Modal } from 'flowbite';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { HttpResult } from 'src/app/core/dto/http-result.dto';
import { LoggerService } from 'src/app/core/services/logger.service';
import Swal from 'sweetalert2';
import { Tabulator } from 'tabulator-tables';
import { MasterDataService } from '../../service/master-data.service';
import { EngineTypeDTO } from './dto/engine-type.dto';
import { SelectedMeasurementFormInterface } from './dto/selected-engine-type.dto';
import { EngineTypeService } from './engine-type.service';
import * as EngineTypeAction from './states/engine-type.action';
import { EngineTypeFeatureState } from './states/engine-type.feature';
import { EngineTypeState } from './states/engine-type.selector';

@Component({
  selector: 'app-engine-type',
  templateUrl: './engine-type.component.html',
  styleUrls: ['./engine-type.component.css'],
})
export class EngineTypeComponent implements OnInit, AfterViewInit, OnDestroy {
  isLoading: boolean = false;
  searchTerm$: string = '';
  dataTable: any[] = [];
  engineTypeState$: Observable<EngineTypeFeatureState>;
  selectedModal: string = '';
  $editModalHtml: HTMLElement = document.getElementById('editEngineType');
  $addModalHtml: HTMLElement = document.getElementById('addEngineType');

  selectedMeasurementForm: SelectedMeasurementFormInterface;

  editModal: Modal;
  addModal: Modal;

  constructor(
    private titleService: Title,
    private readonly store: Store,
    private readonly engineTypeService: EngineTypeService,
    private masterDataService: MasterDataService,
    private toastr: ToastrService
  ) {
    this.logger = new LoggerService(EngineTypeComponent.name);
    this.engineTypeState$ = this.store.select(EngineTypeState);
  }
  ngOnDestroy(): void {
    this.store.dispatch(EngineTypeAction.resetEngineTypeSelection());
  }
  ngAfterViewInit(): void {
    this.editModal = new Modal(document.getElementById('editEngineType'), {});
    this.addModal = new Modal(document.getElementById('addEngineType'), {});
  }

  public columns: Tabulator.ColumnDefinition[] = [
    {
      title: 'No',
      field: '_id',
      headerFilter: 'input',
      headerFilterPlaceholder: '',
      resizable: true,
      hozAlign: 'center',
      vertAlign: 'middle',
      width: 240,
    },
    {
      title: 'Engine Type',
      field: 'name',
      headerFilter: 'input',
      headerFilterPlaceholder: '',
      resizable: true,
      vertAlign: 'middle',
      width: 120,
    },

    {
      title: '',
      field: 'edit',
      headerFilterPlaceholder: '',
      hozAlign: 'center',
      resizable: true,
      vertAlign: 'middle',
      width: 70,
      formatter: (
        cell: Tabulator.CellComponent,
        formatterParams: {},
        onRendered: Tabulator.EmptyCallback
      ) => {
        return `<span class="badge text-sm text-dbx-blue-800 bg-dbx-blue-300 hover:bg-dbx-blue-400 ">Edit</span>`;
      },
      cellClick: function (e, cell) {
        var data = cell.getData();
        const measurementFormData: SelectedMeasurementFormInterface = {
          name: data.name,
          uuid: uuid.v4(),
        };

        this.selectedMeasurementForm = measurementFormData;

        console.log('edit', measurementFormData);
        this.editModal.show();
      }.bind(this),
    },
    {
      title: '',
      field: 'delete',
      headerFilterPlaceholder: '',
      resizable: true,
      hozAlign: 'center',
      vertAlign: 'middle',
      width: 70,

      formatter: (
        cell: Tabulator.CellComponent,
        formatterParams: {},
        onRendered: Tabulator.EmptyCallback
      ) => {
        return `<span class="badge text-sm text-dbx-error-700 bg-dbx-error-300 hover:bg-dbx-error-400 ">Delete</span>`;
      },
      cellClick: function (e, cell) {
        Swal.fire({
          title: 'Are you sure?',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Yes, delete it!',
          buttonsStyling: false,
        }).then(async (result) => {
          if (result.isConfirmed) {
            var data = cell.getData().name;
            await this.removeEngineType(data);
          }
        });
      }.bind(this),
    },
  ];

  public options: Tabulator.Options = {
    height: '100%',
    pagination: true,
    paginationMode: 'local',
    paginationSize: 10,
    paginationSizeSelector: [10, 20, 50, 100, 200, 500],
    layout: 'fitColumns',
    reactiveData: true,
  };
  // End of Tabulator Setting

  // title setting
  title = 'EMW | Engine Type';
  // end of title setting

  // Log Setting
  logger: LoggerService;
  // End of Log Setting

  ngOnInit(): void {
    this.titleService.setTitle(this.title);
    this.initData();
  }

  searchReport(event: any) {
    this.searchTerm$ = event;
    this.logger.log('From Search => ', event);
  }

  async initData(): Promise<void> {
    try {
      console.log('Successfully called');
      // TODO: Enable error handling. Especially for 404 error. THANSK!

      const engineTypeResponse: HttpResult<EngineTypeDTO[]> =
        await this.engineTypeService.getEngineTypeAll();

      this.store.dispatch(EngineTypeAction.onRemoveEngineType());
      this.store.dispatch(EngineTypeAction.resetEngineTypeSelection());
      this.dataTable = [];
      engineTypeResponse.data.forEach((engineType) => {
        this.store.dispatch(EngineTypeAction.onLoadData(engineType));
        this.store.dispatch(
          EngineTypeAction.setSelectionsEngineType({
            id: engineType.name,
            name: engineType.name,
          })
        );
        const editedData = {
          _id: engineType._id,
          name: engineType.name,
          edit: 'Edit',
          delete: 'Delete',
        };
        this.dataTable.push(editedData);
      });
      console.log(this.dataTable);
    } catch (e) {
      this.logger.error(String(e));
    }
  }

  addEngineType() {
    // addEngineType
    this.addModal.show();
  }

  async updateEngineType(): Promise<void> {
    this.editModal.hide();

    // TODO: Init data cant be loadead
    await this.initData();

    Swal.fire('Success!', 'Successfully updated Engine Type!', 'success');
  }

  async postAddEngineType(): Promise<void> {
    this.addModal.hide();

    // TODO: Init data cant be loadead
    await this.initData();
  }

  @Confirmable()
  async removeEngineType(engineTypeName: string): Promise<void> {
    await this.engineTypeService.removeEngineType(engineTypeName);

    this.toastr.success('Successfully deleted Engine Type', 'Success!!');

    this.initData();
  }
}
