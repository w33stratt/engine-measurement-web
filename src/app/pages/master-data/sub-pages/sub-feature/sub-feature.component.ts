import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Store } from '@ngrx/store';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { HttpResult } from 'src/app/core/dto/http-result.dto';
import { LoggerService } from 'src/app/core/services/logger.service';
import Swal from 'sweetalert2';
import { Tabulator } from 'tabulator-tables';
import * as uuid from 'uuid';
import { MasterDataService } from '../../service/master-data.service';
import { EngineTypeDTO } from '../engine-type/dto/engine-type.dto';
import { SelectedMeasurementFormInterface } from '../engine-type/dto/selected-engine-type.dto';
import { EngineTypeService } from '../engine-type/engine-type.service';
import * as EngineTypeAction from '../engine-type/states/engine-type.action';
import { EngineTypeFeatureState } from '../engine-type/states/engine-type.feature';
import { EngineTypeState } from '../engine-type/states/engine-type.selector';
import { SubFeatureService } from './sub-feature.service';

@Component({
  selector: 'app-sub-feature',
  templateUrl: './sub-feature.component.html',
  styleUrls: ['./sub-feature.component.css'],
})
export class SubFeatureComponent implements OnInit, AfterViewInit, OnDestroy {
  searchTerm$: string = '';
  dataTable: any[] = [];
  engineTypeState$: Observable<EngineTypeFeatureState>;
  selectedModal: string = '';
  $editModalHtml: HTMLElement = document.getElementById('editEngineType');
  $addModalHtml: HTMLElement = document.getElementById('addEngineType');

  selectedMeasurementForm: SelectedMeasurementFormInterface;

  // editModal: Modal;
  // addModal: Modal;

  constructor(
    private titleService: Title,
    private readonly store: Store,
    private readonly engineTypeService: EngineTypeService,
    private readonly subFeatureService: SubFeatureService,
    private masterDataService: MasterDataService,
    private toastr: ToastrService
  ) {
    this.logger = new LoggerService(SubFeatureComponent.name);
    this.engineTypeState$ = this.store.select(EngineTypeState);
  }
  ngOnDestroy(): void {
    this.store.dispatch(EngineTypeAction.resetEngineTypeSelection());
  }
  ngAfterViewInit(): void {
    // this.editModal = new Modal(document.getElementById('editEngineType'), {});
    // this.addModal = new Modal(document.getElementById('addEngineType'), {});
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
      title: 'Sub Feature',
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
  title = 'EMW | Sub Feature';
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

  addSubFeature() {
    // addSubFeature
    // this.addModal.show();
  }

  async updateSubFeature(): Promise<void> {
    // this.editModal.hide();

    // TODO: Init data cant be loadead
    await this.initData();

    Swal.fire('Success!', 'Successfully updated Sub Feature!', 'success');
  }

  async postAddSubFeature(): Promise<void> {
    // this.addModal.hide();

    // TODO: Init data cant be loadead
    await this.initData();
  }

  @Confirmable()
  async removeSubFeature(subFeatureName: string): Promise<void> {
    await this.subFeatureService.removeSubFeature(subFeatureName);

    this.toastr.success('Successfully deleted Sub Feature', 'Success!!');

    this.initData();
  }
}
