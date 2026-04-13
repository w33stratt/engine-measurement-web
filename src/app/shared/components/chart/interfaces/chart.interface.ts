import { ChartType } from "ng-apexcharts";

export interface ChartInterface {
  chartType: ChartType,
  label: string[],
  series: any,
}