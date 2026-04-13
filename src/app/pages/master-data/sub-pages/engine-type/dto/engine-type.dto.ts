import { Tabulator } from 'tabulator-tables';

export interface EngineTypeDTO {
  // uniqueId:     string;
  // serialNumber: string;
  _id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface InsertEngineTypeDTO {
  // uniqueId:     string;
  // serialNumber: string;
  existing: boolean;
  name: string;
  createdBy: string;
}

export interface InsertEngineTypeExistingDTO {
  // uniqueId:     string;
  // serialNumber: string;
  existing: boolean;
  destination: string;
  origin: string;
}

export const EngineTypeTableDTO: Tabulator.ColumnDefinition[] = [
  {
    title: 'No',
    field: 'id',
    headerFilter: 'input',
    headerFilterPlaceholder: '',
    resizable: true,
    hozAlign: 'center',
    vertAlign: 'middle',
    width: 40,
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
    title: 'Edit',
    field: 'name',
    headerFilterPlaceholder: '',
    resizable: true,
    vertAlign: 'middle',
    width: 120,
    cellClick: function (e, cell) {},
  },
];
