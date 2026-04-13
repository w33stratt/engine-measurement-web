import { Component, OnDestroy, OnInit } from '@angular/core';
import { LoggerService } from 'src/app/core/services/logger.service';
import { RouteHelperService } from 'src/app/core/services/route-helper.service';

@Component({
  selector: 'app-master-data',
  templateUrl: './master-data.component.html',
  styleUrls: ['./master-data.component.css'],
})
export class MasterDataComponent implements OnInit, OnDestroy {
  logger: LoggerService;

  constructor(private route: RouteHelperService) {
    this.logger = new LoggerService(MasterDataComponent.name);
  }
  ngOnInit(): void {
    RouteHelperService.createRouteGroup('Master Data', {
      basePath: this.route.getBasePath(),
      groupIcon: 'menu',
      path: 'master-data',
      route: this.route.getLoadedRoutes(),
    });
  }
  ngOnDestroy(): void {}
}
