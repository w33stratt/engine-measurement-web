import { Component, Input, ViewChild } from "@angular/core";

import {
  ApexChart,
  ChartComponent as ApexChartComponent,
  ApexLegend,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexResponsive
} from "ng-apexcharts";
import { SummaryDataDTO } from "src/app/pages/management/sub-pages/project-detail/dto/summary-data.dto";

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive | ApexResponsive[];
};

@Component({
  selector: "app-chart",
  templateUrl: "./chart.component.html",
  styleUrls: ["./chart.component.css"]
})
export class ChartComponent {
  @ViewChild("chart") chart: ApexChartComponent;
  public chartOptions: Partial<ChartOptions>;
  @Input() summaryData : SummaryDataDTO
  @Input() series : any

  constructor() {
    this.chartOptions = {
      chart: {
        height: 390,
        type: "radialBar"
      },
      plotOptions: {
        radialBar: {
          offsetY: 0,
          startAngle: 0,
          endAngle: 270,
          hollow: {
            margin: 5,
            size: "30%",
            background: "transparent",
            image: undefined
          },
          dataLabels: {
            name: {
              show: false
            },
            value: {
              show: false
            }
          }
        }
      },
      colors: ["#4470AD", "#658CC3", "#8AA7D1"],
      labels: ["KPI (%)", "Budget (%)", "Document"],
      legend: {
        show: true,
        floating: true,
        fontSize: "16px",
        position: "right",
        offsetX: 120,
        offsetY: 10,
        labels: {
          useSeriesColors: true
        },
        formatter: function(seriesName, opts) {
          return seriesName + ":  " + opts.w.globals.series[opts.seriesIndex];
        },
        itemMargin: {
          horizontal: 3
        }
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              show: false
            }
          }
        }
      ]
    };
  }
}
