import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { HttpService } from 'src/app/providers/http/http.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageServiceInterface } from '../interfaces/localstorage.service.interface';
import { LocalstorageService } from './localstorage.service';
import { LoggerService } from './logger.service';

interface PersonalInformation {
  email: string;
  jabatan: string;
  personalName: string;
  personalNumber: string;
  unit: string;
}

@Injectable()
export class UserSoeService extends HttpService<PersonalInformation> {
  logger: LoggerService;
  localService: LocalStorageServiceInterface;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(UserSoeService.name);
    this.localService = new LocalstorageService();
  }

  async setPersonalInfoCache(personalNumber: string): Promise<void> {
    const cachedPersonalInformationRaw = localStorage.getItem(
      LocalServiceConst.USER_INFO
    );

    if (!cachedPersonalInformationRaw) {
      const personalInformation: PersonalInformation = await this.getUserInfo(
        personalNumber
      );

      this.logger.log('Storing to Cache => ', personalInformation);
      this.localService.saveData(
        LocalServiceConst.USER_INFO,
        JSON.stringify(personalInformation)
      );
    } else {
      this.logger.log(
        'Fetch from Cache =>',
        JSON.parse(
          this.localService.getData(
            LocalServiceConst.USER_INFO
          ) as unknown as string
        )
      );
    }
  }

  getPersonalInformationFromCache(): PersonalInformation {
    if (localStorage.getItem(LocalServiceConst.USER_INFO)) {
      return JSON.parse(
        this.localService.getData(
          LocalServiceConst.USER_INFO
        ) as unknown as string
      ) as PersonalInformation;
    } else {
      return null;
    }
  }

  async getUserInfo(
    personalNumber: string
  ): Promise<PersonalInformation | null> {
    const headers = new HttpHeaders().set('x-api-key', '343C-ED0B-4137-B27E');

    const request = this.getCustomUrlWithHeader(
      'https://api.gmf-aeroasia.co.id/th/soe/v1/employee/' + personalNumber,
      { headers: headers }
    );

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response['body'] as PersonalInformation;

    return results;
  }

  removeUserInfoFromCache(): void {
    this.localService.removeData(LocalServiceConst.USER_INFO);
  }

}
