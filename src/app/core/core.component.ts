import { BehaviorSubject } from 'rxjs';
import { LocalStorageServiceInterface } from './interfaces/localstorage.service.interface';

interface PersonalInformation {
  email: string;
  jabatan: string;
  personalName: string;
  personalNumber: string;
  unit: string;
}

export abstract class CoreComponent {
  isScrolled$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  localStorage: LocalStorageServiceInterface;

  getLocalUserInfo(): PersonalInformation {
    return this.localStorage.getData('USER_INFO').toObject<PersonalInformation>();
  }

  onScroll(event: any) {
    const verticalOffset =
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    if (verticalOffset > 48) {
      this.isScrolled$.next(false);
    } else {
      this.isScrolled$.next(true);
    }
  }
}
