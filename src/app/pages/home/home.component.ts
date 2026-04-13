import { Component, OnDestroy, OnInit } from '@angular/core';
import { LocalStorageServiceInterface } from 'src/app/core/interfaces/localstorage.service.interface';
import { LocalstorageService } from 'src/app/core/services/localstorage.service';
import { LoggerService } from 'src/app/core/services/logger.service';
import { RouteHelperService } from 'src/app/core/services/route-helper.service';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { PersonalInformation } from 'src/app/shared/components/sidebar/interfaces/sidebar.interface';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  logger: LoggerService;

  userInfo: PersonalInformation
  localSerive: LocalStorageServiceInterface;

  constructor(
    private route: RouteHelperService,
    private readonly soeService: UserSoeService,
  ) {
    this.logger = new LoggerService(HomeComponent.name);
    this.localSerive = new LocalstorageService();
  }
  ngOnInit(): void {

    const _tempObject: PersonalInformation =
      this.soeService.getPersonalInformationFromCache();

    this.userInfo = _tempObject;

    RouteHelperService.createRouteGroup('Dashboard', {
      basePath: this.route.getBasePath(),
      groupIcon: 'presentation-chart-line',
      path: 'dashboard',
      route: this.route.getLoadedRoutes()
    });

  }
  ngOnDestroy(): void {
  }

}
