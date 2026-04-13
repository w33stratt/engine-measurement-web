import { Component } from '@angular/core';
import { Route } from '@angular/router';
import { BaseComponent } from 'src/app/core/interfaces/base.component.interface';
import { LoggerService } from 'src/app/core/services/logger.service';
import { RouteHelperService } from 'src/app/core/services/route-helper.service';

@Component({
  selector: 'app-measurement',
  templateUrl: './measurement.component.html',
  styleUrls: ['./measurement.component.css'],
})
export class MeasurementComponent implements BaseComponent {
  logger: LoggerService;

  constructor(private route: RouteHelperService) {
    this.logger = new LoggerService(MeasurementComponent.name);
  }

  ngOnInit(): void {
    let routes: Route[] = this.route.getLoadedRoutes();

    RouteHelperService.createRouteGroup('Main Menu', {
      basePath: this.route.getBasePath(),
      groupIcon: 'menu',
      path: 'measurement',
      route: routes,
    });
  }
  ngOnDestroy(): void {}
}
