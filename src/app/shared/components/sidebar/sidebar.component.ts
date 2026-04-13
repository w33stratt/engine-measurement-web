import {
  animate, state,
  style, transition, trigger
} from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { Event, NavigationEnd, NavigationStart } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';
import { BehaviorSubject } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { LocalStorageServiceInterface } from 'src/app/core/interfaces/localstorage.service.interface';
import { LocalstorageService } from 'src/app/core/services/localstorage.service';
import { RouteHelperService, RouteSidebar } from 'src/app/core/services/route-helper.service';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { environment } from 'src/environments/environment';
import { ShowHideType, SidebarChildrenGroupMenu } from './interfaces/sidebar.interface';
import { SidebarService } from './sidebar.service';

interface PersonalInformation {
  email: string;
  jabatan: string;
  personalName: string;
  personalNumber: string;
  unit: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  animations: [
    trigger('showHide', [
      state(
        'show',
        style({
          zIndex: 10,
        })
      ),
      state(
        'hide',
        style({
          zIndex: -50,
        })
      ),
      transition('show => hide', [animate('0.1s')]),
      transition('hide => show', [animate('0.9s')]),
    ]),
  ],
})
export class SidebarComponent implements OnInit {
  private readonly kcService: KeycloakService
  userInfo: PersonalInformation
  localSerive: LocalStorageServiceInterface;
  sidebarState: ShowHideType = 'hide';



  public sidebarState$ = new BehaviorSubject<ShowHideType>('hide');
  public subMenuTitle$ = new BehaviorSubject<string>('');
  public sidebarRoute: RouteSidebar[] = [];


  public subMenu!: SidebarChildrenGroupMenu[];
  public activeBasePath: string = '';

  constructor(

    private _router: RouteHelperService,
    private _sidebar: SidebarService,
    private readonly soeService: UserSoeService,
  ) {
    this.localSerive = new LocalstorageService();
  }

  ngOnInit(): void {

    const _tempObject: PersonalInformation =
      this.soeService.getPersonalInformationFromCache();

    this.userInfo = _tempObject;

    /**
     * Creating routes for main sidebar
     *
     */
    RouteHelperService.createSidebarRoute({ path: 'home', icon: 'home' }, this._router.router.config);
    RouteHelperService.createSidebarRoute({ path: 'measurement', icon: 'briefcase' }, this._router.router.config);
    RouteHelperService.createSidebarRoute({ path: 'master-data', icon: 'database' }, this._router.router.config);

    /**
     *
     *
     *
     */
    this.subMenu = RouteHelperService.groupRoute;
    this.activeBasePath = this._router.getBasePath();
    this.sidebarRoute = RouteHelperService.sidebarRoute;
  }

  capitalize(input: string, nextIndex: number): string {
    const _first = input.substring(1, input.length).charAt(0).toUpperCase();
    return `${_first}${input.slice(nextIndex)}`;
  }


  toggleSidebar(): void {
    this._sidebar.subMenuTitle$.next(this.capitalize(this._router.router.url, 2));

    this._router.router.events.subscribe((event: Event) => {
      if (
        event instanceof NavigationStart &&
        this._sidebar.sidebarState$.getValue() === 'show'
      ) {
        this._sidebar.hideSidebar();
      }

      if (
        event instanceof NavigationEnd &&
        this._sidebar.sidebarState$.getValue() === 'hide' &&
        this._router.removeFirstSlash(this._router.router.url).split('/').length <= 1
      ) {
        this.activeBasePath = this._router.removeFirstSlash(event.url);
        setTimeout(() => {
          this.subMenu = RouteHelperService.groupRoute.filter(route => route.groupBasePath === this._router.getBasePath());
          this._sidebar.showSidebar();
          this._sidebar.subMenuTitle$.next(this.capitalize(event.url, 2));
        }, 200);
      }

      return;
    });

    this._sidebar.toggleSidebar();
  }

  hideSidebar() {
    this._sidebar.hideSidebar();
  }

  showSidebar() {
    this._sidebar.showSidebar();
  }

  getSidebar() {
    return this._sidebar;
  }

  getSidebarCurrentValue() {
    return this._sidebar.sidebarState$.getValue();
  }

  @Confirmable({
    title: 'Are you sure?',
    html: `you wish to log out. Continue?`,
    icon: 'warning',
    confirmButtonText: 'Yes, log out',
    denyButtonText: "No, i'm not sure",
  })
  onClickLogout() {
    this.kcService.logout(environment.baseUrl);
  }
}
