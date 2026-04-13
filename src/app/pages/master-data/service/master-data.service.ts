import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { LoggerService } from 'src/app/core/services/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { SearchFeatureDTO } from '../../measurement/dto/measurement-form.dto';
import { EngineTypeDTO } from '../sub-pages/engine-type/dto/engine-type.dto';

@Injectable()
export class MasterDataService extends HttpService<
  EngineTypeDTO[] | EngineTypeDTO
> {
  logger: LoggerService;

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(MasterDataService.name);
  }

  async getEngineType(): Promise<EngineTypeDTO[]> {
    const request = this.getWithoutParam('/enginetype');

    const response = await lastValueFrom(request);

    const data: EngineTypeDTO[] = response as EngineTypeDTO[];

    this.logger.log('data received =>', data);
    return data;
  }

  async getFeature(name: string): Promise<SearchFeatureDTO[]> {
    console.log('From Service', name);
    const request = this.getWithoutParam(
      environment.apiUrl + '/measurementform/search/feature?name=' + name
    );

    const response = await lastValueFrom(request);

    const result: SearchFeatureDTO[] = response['data'] as SearchFeatureDTO[];

    console.log('data feature received =>', result);
    return result;
  }
}
